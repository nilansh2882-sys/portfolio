const githubApiBase = "https://api.github.com";
function asRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value)
        ? value
        : null;
}
function stringValue(value, fallback = "") {
    return typeof value === "string" ? value : fallback;
}
function nonNegativeInteger(value) {
    return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : 0;
}
async function fetchJson(url, signal) {
    const response = await fetch(url, {
        signal,
        headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) {
        if (response.status === 403) {
            throw new Error("GitHub is limiting requests right now. Try again in a little while.");
        }
        if (response.status === 404) {
            throw new Error("That GitHub profile could not be found.");
        }
        throw new Error(`GitHub could not load this data (${response.status}). Try again.`);
    }
    return response.json();
}
function parseProfile(value) {
    const record = asRecord(value);
    if (!record || typeof record.login !== "string" || typeof record.html_url !== "string") {
        throw new Error("GitHub returned profile data in an unexpected format.");
    }
    return {
        login: record.login,
        name: stringValue(record.name, record.login),
        avatarUrl: stringValue(record.avatar_url),
        profileUrl: record.html_url,
        publicRepos: nonNegativeInteger(record.public_repos),
        followers: nonNegativeInteger(record.followers),
    };
}
function parseRepository(value) {
    const record = asRecord(value);
    if (!record || typeof record.name !== "string" || typeof record.html_url !== "string") {
        return null;
    }
    return {
        name: record.name,
        description: stringValue(record.description, "No description added yet."),
        htmlUrl: record.html_url,
        language: typeof record.language === "string" ? record.language : null,
        stars: nonNegativeInteger(record.stargazers_count),
        forks: nonNegativeInteger(record.forks_count),
        pushedAt: stringValue(record.pushed_at),
        isFork: record.fork === true,
    };
}
export async function loadGithubSnapshot(username, signal) {
    const encodedUsername = encodeURIComponent(username.trim());
    const [profileData, repositoryData] = await Promise.all([
        fetchJson(`${githubApiBase}/users/${encodedUsername}`, signal),
        fetchJson(`${githubApiBase}/users/${encodedUsername}/repos?type=owner&per_page=100&sort=updated`, signal),
    ]);
    const profile = parseProfile(profileData);
    if (!Array.isArray(repositoryData)) {
        throw new Error("GitHub returned repository data in an unexpected format.");
    }
    const repositories = repositoryData
        .map(parseRepository)
        .filter((repository) => repository !== null)
        .sort((left, right) => Date.parse(right.pushedAt) - Date.parse(left.pushedAt));
    return { profile, repositories };
}
