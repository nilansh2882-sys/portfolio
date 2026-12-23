export type GithubProfile = {
    login: string;
    name: string;
    avatarUrl: string;
    profileUrl: string;
    publicRepos: number;
    followers: number;
};
export type GithubRepository = {
    name: string;
    description: string;
    htmlUrl: string;
    language: string | null;
    stars: number;
    forks: number;
    pushedAt: string;
    isFork: boolean;
};
export type GithubSnapshot = {
    profile: GithubProfile;
    repositories: GithubRepository[];
};
export declare function loadGithubSnapshot(username: string, signal: AbortSignal): Promise<GithubSnapshot>;
