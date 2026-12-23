export const profile = {
  name: "Nilansh Gupta",
  location: "Shahjahanpur, Uttar Pradesh, India",
  education: "B.Tech student at Invertis University",
  educationDates: "2025–2029",
  focus: "AI-enabled applications, full-stack development, and practical problem solving",
  availability: "Open to AI and Software Engineering internships",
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
    title: "MandiMitra",
    category: "Full-stack · Hackathon project",
    summary: "A smart procurement and queue-management platform for farmers and mandi operators.",
    details:
      "A team-built application with role-based dashboards, crop and slot booking, virtual tokens with QR codes, live queue updates using Socket.IO, and estimated wait times. Built as a hackathon prototype.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
    repoUrl: "https://github.com/nilansh2882-sys/MandiMitra",
    visual: "recommendation",
  },
  {
    number: "02",
    title: "Job Market Skills & Salary Analysis",
    category: "Data analysis · Team project",
    summary: "An interactive dashboard exploring skills and hiring patterns across Indian job postings.",
    details:
      "Analyzes a dataset of 12,000 job listings across 18 standardized role families. My documented contribution focused on Render deployment, Gunicorn setup, and cache management.",
    technologies: ["Python", "Flask", "Pandas", "JavaScript", "Render"],
    repoUrl: "https://github.com/upadhyayharshita07-cmd/Job-Market-Skills-and-Salary-Analysis",
    visual: "prediction",
  },
  {
    number: "03",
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
    number: "04",
    title: "Placement prediction web app",
    category: "Machine learning · Web app",
    summary: "A student project exploring an end-to-end ML workflow.",
    details:
      "Uses academic and project-related inputs with a scikit-learn model, Flask API, and browser interface. This is a learning prototype, not a hiring assessment.",
    technologies: ["Python", "scikit-learn", "Flask", "HTML", "CSS", "JavaScript"],
    repoUrl: "https://github.com/nilansh2882-sys/Placement-prediction",
    visual: "prediction",
  },
  {
    number: "05",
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
    organization: "B.Tech Computer Science & Engineering · Invertis University · 2025–2029",
    description: "Developing core software engineering skills through coursework, problem solving, and practical projects.",
    marker: "01",
  },
  {
    label: "Experience",
    title: "AI/ML Intern",
    organization: "3Skill · 5 Jan – 5 Mar 2026",
    description: "Worked as an AI/ML Intern, gaining practical exposure to Python and machine-learning workflows through project work.",
    marker: "02",
  },
  {
    label: "Learning",
    title: "Energy Literacy Training",
    organization: "Energy Swaraj Foundation · 12 modules",
    description: "Completed 12 learning modules covering energy use, conservation, and practical sustainability.",
    marker: "03",
  },
];


export const skillGroups = [
  { label: "Languages", skills: ["Java", "Python", "JavaScript"] },
  { label: "Frontend", skills: ["HTML", "CSS", "React", "Vite"] },
  { label: "Backend", skills: ["Node.js", "Express", "Flask"] },
  { label: "Data & AI", skills: ["Pandas", "NumPy", "scikit-learn", "TF-IDF"] },
  { label: "Databases & tools", skills: ["MongoDB", "Git", "GitHub"] },
] as const;
