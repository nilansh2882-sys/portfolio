import { useEffect, useState } from "react";
import { milestones, profile, projects, skillGroups, type Project } from "./content";
import {
  loadGithubSnapshot,
  type GithubRepository,
  type GithubSnapshot,
} from "./github";

type GithubState =
  | { status: "loading" }
  | { status: "ready"; snapshot: GithubSnapshot }
  | { status: "error"; message: string };

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}

function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
      <path d="m8 1.3 1.8 3.8 4.2.6-3 2.9.7 4.2L8 10.8l-3.7 2 .7-4.2L2 5.7l4.2-.6L8 1.3Z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.82c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.7 2.63 4.2 1.87.1-.73.4-1.23.73-1.51-2.5-.28-5.13-1.25-5.13-5.55 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.11 2.98.72.8 1.16 1.8 1.16 3.02 0 4.31-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function SectionHeading({
  kicker,
  title,
  note,
}: {
  kicker: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {note ? <p className="section-note">{note}</p> : null}
    </div>
  );
}

function ProjectArt({ project }: { project: Project }) {
  if (project.visual === "recommendation") {
    return (
      <div className="project-art project-art--recommendation" aria-hidden="true">
        <div className="art-film-card art-film-card--one"><span>01</span></div>
        <div className="art-film-card art-film-card--two"><span>02</span></div>
        <div className="art-film-card art-film-card--three"><span>03</span></div>
        <div className="art-connection art-connection--one" />
        <div className="art-connection art-connection--two" />
        <span className="art-label">similarity map</span>
      </div>
    );
  }

  if (project.visual === "prediction") {
    return (
      <div className="project-art project-art--prediction" aria-hidden="true">
        <div className="art-chart">
          <span className="chart-bar chart-bar--small" />
          <span className="chart-bar chart-bar--medium" />
          <span className="chart-bar chart-bar--tall" />
          <span className="chart-bar chart-bar--higher" />
          <svg viewBox="0 0 220 100" preserveAspectRatio="none">
            <path d="M4 82 62 68 111 72 163 38 216 18" />
            <circle cx="62" cy="68" r="4" />
            <circle cx="111" cy="72" r="4" />
            <circle cx="163" cy="38" r="4" />
          </svg>
        </div>
        <span className="art-label">features → model</span>
      </div>
    );
  }

  return (
    <div className="project-art project-art--billing" aria-hidden="true">
      <div className="invoice-sheet">
        <div className="invoice-topline"><span /><span /></div>
        <div className="invoice-row"><span /><i /></div>
        <div className="invoice-row"><span /><i /></div>
        <div className="invoice-row"><span /><i /></div>
        <div className="invoice-total"><span /><strong /></div>
      </div>
      <span className="art-label">invoice / saved</span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ProjectArt project={project} />
      <div className="project-copy">
        <div className="project-meta">
          <span>{project.category}</span>
          <span className="project-number">{project.number}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-details">{project.details}</p>
        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        <a
          className="text-link"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
        >
          See the repository <ArrowIcon diagonal />
        </a>
      </div>
    </article>
  );
}

function formatUpdatedDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recent update";
  return `Updated ${new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "numeric",
  }).format(date)}`;
}

function RepositoryRow({ repository }: { repository: GithubRepository }) {
  return (
    <a
      className="repository-row"
      href={repository.htmlUrl}
      target="_blank"
      rel="noreferrer"
    >
      <span className="repository-icon" aria-hidden="true">⌘</span>
      <span className="repository-main">
        <span className="repository-name-line">
          <strong>{repository.name}</strong>
          {repository.isFork ? <span className="fork-label">fork</span> : null}
        </span>
        <span className="repository-description">{repository.description}</span>
        <span className="repository-stats">
          {repository.language ? <span>{repository.language}</span> : null}
          <span className="repo-stars"><StarIcon /> {repository.stars}</span>
          <span>{formatUpdatedDate(repository.pushedAt)}</span>
        </span>
      </span>
      <ArrowIcon diagonal />
    </a>
  );
}

function GithubColumn() {
  const [state, setState] = useState<GithubState>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    void loadGithubSnapshot(profile.githubUsername, controller.signal)
      .then((snapshot) => setState({ status: "ready", snapshot }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "GitHub data could not be loaded. Try again.",
        });
      });

    return () => controller.abort();
  }, [reloadKey]);

  return (
    <section className="github-panel" aria-labelledby="github-title">
      <div className="github-panel-top">
        <div className="github-title-wrap">
          <span className="github-mark"><GithubIcon /></span>
          <div>
            <p className="eyebrow">Live from GitHub</p>
            <h2 id="github-title">Code shelf</h2>
          </div>
        </div>
        <button
          className="icon-button"
          type="button"
          onClick={() => setReloadKey((current) => current + 1)}
          aria-label="Refresh GitHub repositories"
          title="Refresh repositories"
        >
          ↻
        </button>
      </div>

      {state.status === "loading" ? (
        <div className="github-loading" role="status" aria-live="polite">
          <span className="loading-dot" /> Loading public repositories…
        </div>
      ) : null}

      {state.status === "error" ? (
        <div className="github-error" role="status">
          <p>{state.message}</p>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            Open GitHub profile <ArrowIcon diagonal />
          </a>
        </div>
      ) : null}

      {state.status === "ready" ? (
        <>
          <div className="github-profile-row">
            <img
              className="github-avatar"
              src={state.snapshot.profile.avatarUrl}
              alt=""
              width="44"
              height="44"
            />
            <div>
              <strong>{state.snapshot.profile.name}</strong>
              <a href={state.snapshot.profile.profileUrl} target="_blank" rel="noreferrer">
                @{state.snapshot.profile.login}
              </a>
            </div>
          </div>
          <div className="github-counts">
            <span><strong>{state.snapshot.profile.publicRepos}</strong> public repos</span>
            <span><strong>{state.snapshot.profile.followers}</strong> followers</span>
          </div>
          <div className="repository-list">
            {state.snapshot.repositories.slice(0, 5).map((repository) => (
              <RepositoryRow key={repository.htmlUrl} repository={repository} />
            ))}
            {state.snapshot.repositories.length === 0 ? (
              <p className="empty-repositories">No public repositories yet.</p>
            ) : null}
          </div>
          <a
            className="github-all-link"
            href={state.snapshot.profile.profileUrl}
            target="_blank"
            rel="noreferrer"
          >
            View all repositories <ArrowIcon diagonal />
          </a>
          <p className="github-refresh-note">Public repositories refresh when this page opens.</p>
        </>
      ) : null}
    </section>
  );
}


type ContributionDay = { date: string; count: number; level: number };
type ActivitySnapshot = {
  updatedAt: string;
  github: { username: string; total: number; contributions: ContributionDay[] };
  leetcode: {
    username: string;
    totalSolved: number;
    easySolved: number;
    mediumSolved: number;
    hardSolved: number;
    streak: number;
    activeDays: number;
    contributions: ContributionDay[];
  };
};

function ActivityHeatmap({
  label,
  days,
  total,
}: {
  label: string;
  days: ContributionDay[];
  total: number;
}) {
  const byDate = new Map(days.map((day) => [day.date, day]));
  const today = new Date();
  const end = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 363);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  const cells: ContributionDay[] = [];
  for (let cursor = new Date(start); cursor <= end; cursor.setUTCDate(cursor.getUTCDate() + 1)) {
    const date = cursor.toISOString().slice(0, 10);
    cells.push(byDate.get(date) ?? { date, count: 0, level: 0 });
  }
  const weeks: ContributionDay[][] = [];
  for (let index = 0; index < cells.length; index += 7) {
    weeks.push(cells.slice(index, index + 7));
  }

  return (
    <div className="activity-calendar">
      <div className="activity-calendar-heading">
        <span>{label}</span>
        <strong>{total.toLocaleString("en-IN")} contributions</strong>
      </div>
      <div className="activity-months" aria-hidden="true">
        <span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span>
      </div>
      <div className="activity-grid" role="img" aria-label={`${label}: ${total} contributions in the last year`}>
        {weeks.map((week, weekIndex) => (
          <div className="activity-week" key={weekIndex}>
            {week.map((day) => (
              <span
                className={`activity-cell activity-level-${Math.max(0, Math.min(4, day.level))}`}
                key={day.date}
                title={`${day.count} on ${day.date}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="activity-legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => <i className={`activity-cell activity-level-${level}`} key={level} />)}
        <span>More</span>
      </div>
    </div>
  );
}

function ActivitySection() {
  const [snapshot, setSnapshot] = useState<ActivitySnapshot | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/data/activity.json", { signal: controller.signal, cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Activity data is not available yet.");
        return response.json() as Promise<ActivitySnapshot>;
      })
      .then(setSnapshot)
      .catch(() => setSnapshot(null))
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  return (
    <section className="activity-section" id="activity">
      <SectionHeading
        kicker="Consistency, not just streaks"
        title="A year in code."
        note="Daily activity from GitHub and LeetCode, refreshed automatically."
      />
      {loading ? (
        <p className="activity-status">Loading contribution history…</p>
      ) : snapshot ? (
        <div className="activity-panels">
          <article className="activity-card">
            <div className="activity-card-top">
              <span className="activity-platform-mark github-platform-mark"><GithubIcon /></span>
              <div><p className="eyebrow">GitHub</p><h3>Building in public</h3></div>
              <a href={profile.githubUrl} target="_blank" rel="noreferrer">Profile ↗</a>
            </div>
            <ActivityHeatmap label="GitHub activity" days={snapshot.github.contributions} total={snapshot.github.total} />
          </article>
          <article className="activity-card">
            <div className="activity-card-top">
              <span className="activity-platform-mark leetcode-platform-mark">LC</span>
              <div><p className="eyebrow">LeetCode</p><h3>Problem solving</h3></div>
              <a href="https://leetcode.com/u/nilansh2882/" target="_blank" rel="noreferrer">Profile ↗</a>
            </div>
            <div className="leetcode-stats">
              <div><strong>{snapshot.leetcode.totalSolved}</strong><span>solved</span></div>
              <div><strong>{snapshot.leetcode.streak}</strong><span>day streak</span></div>
              <div><strong>{snapshot.leetcode.activeDays}</strong><span>active days</span></div>
            </div>
            <div className="difficulty-stats">
              <span><i className="difficulty-easy" /> Easy <strong>{snapshot.leetcode.easySolved}</strong></span>
              <span><i className="difficulty-medium" /> Medium <strong>{snapshot.leetcode.mediumSolved}</strong></span>
              <span><i className="difficulty-hard" /> Hard <strong>{snapshot.leetcode.hardSolved}</strong></span>
            </div>
            <ActivityHeatmap label="LeetCode submissions" days={snapshot.leetcode.contributions} total={snapshot.leetcode.contributions.reduce((sum, day) => sum + day.count, 0)} />
          </article>
          <p className="activity-updated">Last automated update: {new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(snapshot.updatedAt))}</p>
        </div>
      ) : (
        <div className="activity-empty">
          <strong>Activity tracking is being set up.</strong>
          <span>The first snapshot will appear after the scheduled workflow runs.</span>
        </div>
      )}
    </section>
  );
}

function MilestonesSection() {
  return (
    <section className="milestones-section" id="milestones">
      <SectionHeading
        kicker="The timeline"
        title="Small steps, real progress."
        note="Education, work, and learning milestones so far."
      />
      <div className="milestone-list">
        {milestones.map((milestone) => (
          <article className="milestone" key={milestone.title}>
            <span className="milestone-marker">{milestone.marker}</span>
            <div className="milestone-content">
              <div className="milestone-label">{milestone.label}</div>
              <h3>{milestone.title}</h3>
              <p className="milestone-organization">{milestone.organization}</p>
              <p className="milestone-description">{milestone.description}</p>
            </div>
            <span className="milestone-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Nilansh Gupta, back to top">
          <span className="wordmark-monogram">NG</span>
          <span>Nilansh Gupta</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#skills">Skills</a>
          <a href="#work">Projects</a>
          <a href="#activity">Activity</a>
          <a href="#milestones">Milestones</a>
        </nav>
        <a className="header-github" href={profile.githubUrl} target="_blank" rel="noreferrer">
          <GithubIcon /> <span>GitHub</span> <ArrowIcon diagonal />
        </a>
      </header>

      <div className="page-grid" id="top">
        <main>
          <section className="hero-section" aria-labelledby="hero-title">
            <div className="hero-overline">
              <span className="availability-dot" /> {profile.availability}
            </div>
            <p className="hero-kicker">Software · AI · Full-stack</p>
            <h1 id="hero-title">Turning data into <em>useful things.</em></h1>
            <p className="hero-description">
              I’m {profile.name}, a B.Tech CSE student at Invertis University. I build practical web applications, explore machine-learning workflows, and enjoy solving problems with software.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a className="button button-secondary" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
                Connect on LinkedIn <ArrowIcon diagonal />
              </a>
            </div>
            <div className="hero-footnote">
              <span>{profile.location}</span>
              <span className="footnote-divider" />
              <span>{profile.educationDates}</span>
            </div>
            <div className="hero-stamp" aria-hidden="true">
              <span>DATA</span><b>↘</b><span>INSIGHT</span>
            </div>
          </section>

          <section className="skills-section" id="skills">
            <SectionHeading
              kicker="Technical toolkit"
              title="Tools I work with."
              note="Technologies I’ve used across coursework and personal or team projects."
            />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-group" key={group.label}>
                  <h3>{group.label}</h3>
                  <ul className="skill-tags">
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section className="work-section" id="work">
            <SectionHeading
              kicker="Selected projects"
              title="Things I’ve built."
              note="Full-stack applications, data projects, and practical machine-learning experiments."
            />
            <div className="project-list">
              {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
            </div>
          </section>

          <ActivitySection />

          <MilestonesSection />

          <section className="closing-card" id="contact">
            <span className="closing-orbit" aria-hidden="true" />
            <p className="eyebrow">Currently learning</p>
            <h2>Software engineering, practical AI, and meaningful projects.</h2>
            <p>
              Looking for opportunities to learn from developers, contribute to real software, and build useful applications.
            </p>
            <a className="button button-light" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
              Say hello on LinkedIn <ArrowIcon diagonal />
            </a>
          </section>
        </main>

        <aside className="sidebar" aria-label="GitHub and current focus">
          <GithubColumn />
          <section className="focus-panel">
            <p className="eyebrow">Current focus</p>
            <h2>Build, understand, improve.</h2>
            <div className="focus-step"><span>01</span><p>Understand the problem and design the solution</p></div>
            <div className="focus-step"><span>02</span><p>Build the application and connect its data</p></div>
            <div className="focus-step"><span>03</span><p>Test, refine, and make it useful</p></div>
          </section>
          <a className="linkedin-card" href={profile.linkedInUrl} target="_blank" rel="noreferrer">
            <span className="linkedin-symbol">in</span>
            <span><strong>More about me</strong><small>LinkedIn profile</small></span>
            <ArrowIcon diagonal />
          </a>
        </aside>
      </div>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with curiosity, code, and continuous learning.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
