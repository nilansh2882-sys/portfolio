export const profile = {
  name: "Nilansh Gupta",
  location: "Shahjahanpur, Uttar Pradesh, India",
  education: "B.Tech student at Invertis University",
  educationDates: "2025–2029",
  focus: "Data analysis, ML workflows, and practical AI integration",
  availability: "Open to Data Analyst and AI/ML internships",
  githubUsername: "nilansh2882-sys",
  githubUrl: "https://github.com/nilansh2882-sys",
  linkedInUrl: "https://www.linkedin.com/in/nilansh-gupta-04263032a/",
} as const;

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

export const projects: Project[] = [
  {
    number: "01",
    title: "Movie recommendation system",
    category: "Machine learning · Web app",
    summary: "Finds movies similar to a title you enter.",
    details:
      "Uses TF-IDF and cosine similarity to compare movie information, with Flask serving recommendations through a custom interface.",
    technologies: ["Python", "TF-IDF", "Cosine similarity", "Flask"],
    repoUrl: "https://github.com/nilansh2882-sys/netflix-based-recommendation-",
    visual: "recommendation",
  },
  {
    number: "02",
    title: "Placement prediction web app",
    category: "Machine learning · Web app",
    summary: "A learning project for an end-to-end ML workflow.",
    details:
      "Explores how academic and project inputs can be used in a scikit-learn model, with a Flask API and a browser interface. It is a student prototype, not a hiring assessment.",
    technologies: ["Python", "scikit-learn", "Flask", "HTML · CSS · JS"],
    repoUrl: "https://github.com/nilansh2882-sys/Placement-prediction",
    visual: "prediction",
  },
  {
    number: "03",
    title: "Billing system",
    category: "Python · Desktop app",
    summary: "A desktop app for managing products, carts, and invoices.",
    details:
      "Built with Tkinter. It supports category-based product selection, cart updates, bill totals, previews, and saving invoices.",
    technologies: ["Python", "Tkinter", "File handling"],
    repoUrl: "https://github.com/nilansh2882-sys/Billing-system",
    visual: "billing",
  },
];

export type Milestone = {
  label: string;
  title: string;
  organization: string;
  description: string;
  marker: string;
};

export const milestones: Milestone[] = [
  {
    label: "Education",
    title: "B.Tech student",
    organization: "Invertis University · 2025–2029",
    description: "Building a foundation in technology while developing data and ML projects.",
    marker: "01",
  },
  {
    label: "Experience",
    title: "AI/ML Intern",
    organization: "3Skill",
    description: "Started an AI/ML internship and shared project work using Python, scikit-learn, and Flask.",
    marker: "02",
  },
  {
    label: "Learning",
    title: "Energy Literacy Training",
    organization: "Energy Swaraj Foundation · 12 modules",
    description: "Completed training on energy use, conservation, and practical sustainability.",
    marker: "03",
  },
];
