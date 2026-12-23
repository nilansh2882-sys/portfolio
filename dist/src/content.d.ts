export declare const profile: {
    readonly name: "Nilansh Gupta";
    readonly location: "Shahjahanpur, Uttar Pradesh, India";
    readonly education: "B.Tech student at Invertis University";
    readonly educationDates: "2025–2029";
    readonly focus: "Data analysis, ML workflows, and practical AI integration";
    readonly availability: "Open to Data Analyst and AI/ML internships";
    readonly githubUsername: "nilansh2882-sys";
    readonly githubUrl: "https://github.com/nilansh2882-sys";
    readonly linkedInUrl: "https://www.linkedin.com/in/nilansh-gupta-04263032a/";
};
export type Project = {
    number: string;
    title: string;
    category: string;
    summary: string;
    details: string;
    technologies: string[];
    repoUrl: string;
    visual: "recommendation" | "prediction" | "billing";
};
export declare const projects: Project[];
export type Milestone = {
    label: string;
    title: string;
    organization: string;
    description: string;
    marker: string;
};
export declare const milestones: Milestone[];
