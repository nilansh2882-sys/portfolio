# Nilansh Gupta portfolio

A single-page portfolio for data analysis, machine-learning projects, and practical AI workflows.

## Run locally

From the repository root:

```powershell
npm run portfolio
```

Vite serves the page at `http://127.0.0.1:5173` by default.

## Content and GitHub

- Edit the profile, project cards, and milestone list in `src/content.ts`.
- The GitHub sidebar reads the public profile and latest public repositories for `profile.githubUsername` from GitHub's public REST API when the page opens.
- The sidebar shows the five most recently pushed public repositories and links to the complete GitHub profile. It uses no GitHub token.
- GitHub only provides repository information here. Add awards, courses, and work milestones to the `milestones` list in `src/content.ts`.
