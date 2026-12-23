import { mkdir, writeFile } from "node:fs/promises";

const githubUsername = "nilansh2882-sys";
const leetcodeUsername = "nilansh2882";
const outputPath = "public/data/activity.json";

async function getJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "User-Agent": "portfolio-activity-updater",
      Accept: "application/json",
      ...options.headers,
    },
  });
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}) for ${url}`);
  }
  return response.json();
}

function normalizeLevel(count, maxCount) {
  if (!count || !maxCount) return 0;
  const ratio = count / maxCount;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

async function getGithubActivity() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is required to read the GitHub contribution calendar.");

  const to = new Date();
  const from = new Date(to);
  from.setUTCFullYear(from.getUTCFullYear() - 1);
  const query = `
    query contributionCalendar($username: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $username) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;
  const result = await getJson("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Referer: `https://leetcode.com/${leetcodeUsername}/`,
      Origin: "https://leetcode.com",
    },
    body: JSON.stringify({
      query,
      variables: {
        username: githubUsername,
        from: from.toISOString(),
        to: to.toISOString(),
      },
    }),
  });
  const calendar = result?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!calendar) {
    throw new Error(result?.errors?.[0]?.message || "GitHub contribution calendar was unavailable.");
  }
  const rawDays = calendar.weeks.flatMap((week) => week.contributionDays);
  const contributions = rawDays.map((day) => ({
    date: day.date,
    count: Number(day.contributionCount) || 0,
    level: ({
      NONE: 0,
      FIRST_QUARTILE: 1,
      SECOND_QUARTILE: 2,
      THIRD_QUARTILE: 3,
      FOURTH_QUARTILE: 4,
    })[day.contributionLevel] ?? 0,
  }));
  return {
    username: githubUsername,
    total: Number(calendar.totalContributions) || 0,
    contributions,
  };
}

async function getLeetCodeActivity() {
  const query = `
    query userActivity($username: String!) {
      matchedUser(username: $username) {
        username
        submitStats {
          acSubmissionNum {
            difficulty
            count
          }
        }
        userCalendar {
          streak
          totalActiveDays
          submissionCalendar
        }
      }
    }
  `;
  const result = await getJson("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      variables: { username: leetcodeUsername },
    }),
  });
  const user = result?.data?.matchedUser;
  if (!user) throw new Error(`LeetCode user "${leetcodeUsername}" was not found or is not public.`);

  const solved = user.submitStats?.acSubmissionNum ?? [];
  const countFor = (difficulty) =>
    Number(solved.find((entry) => entry.difficulty === difficulty)?.count) || 0;
  const calendar = JSON.parse(user.userCalendar?.submissionCalendar || "{}");
  const rawDays = Object.entries(calendar).map(([timestamp, count]) => {
    const date = new Date(Number(timestamp) * 1000).toISOString().slice(0, 10);
    return { date, count: Number(count) || 0 };
  });
  const maxCount = Math.max(0, ...rawDays.map((day) => day.count));
  const contributions = rawDays
    .map((day) => ({ ...day, level: normalizeLevel(day.count, maxCount) }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return {
    username: leetcodeUsername,
    totalSolved: countFor("All"),
    easySolved: countFor("Easy"),
    mediumSolved: countFor("Medium"),
    hardSolved: countFor("Hard"),
    streak: Number(user.userCalendar?.streak) || 0,
    activeDays: Number(user.userCalendar?.totalActiveDays) || 0,
    contributions,
  };
}

const [github, leetcode] = await Promise.all([
  getGithubActivity(),
  getLeetCodeActivity(),
]);
const snapshot = {
  updatedAt: new Date().toISOString(),
  github,
  leetcode,
};

await mkdir("public/data", { recursive: true });
await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Updated ${outputPath} for @${githubUsername} and @${leetcodeUsername}.`);
