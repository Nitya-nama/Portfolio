export interface Certification {
  id: string;
  title: string;
  issuer: string;
  category: string;
  completed: boolean;
  date: string | null;
  status: "Completed" | "In Progress";
  credentialUrl: string | null;
}

const BASE = import.meta.env.BASE_URL;

export const certifications: Certification[] = [
  {
    id: "microsoft-ai-ml-engineering",
    title: "Microsoft AI/ML Engineering Professional",
    issuer: "Microsoft",
    category: "Machine Learning",
    completed: true,
    date: "Dec 2025",
    status: "Completed",
    credentialUrl: `${BASE}certificates/MICROSOFT_AI_ML.jpeg`,
  },
  {
    id: "stanford-ml-specialization",
    title: "Machine Learning Specialization",
    issuer: "Stanford University · Coursera",
    category: "Machine Learning",
    completed: true,
    date: "Jul 2025",
    status: "Completed",
    credentialUrl: `${BASE}certificates/STANFORD_ML.jpeg`,
  },
  {
    id: "google-cloud-generative-ai",
    title: "Generative AI",
    issuer: "Google Cloud",
    category: "Cloud",
    completed: true,
    date: "Feb 2025",
    status: "Completed",
    credentialUrl: `${BASE}certificates/GOOGLEGENAI.png`,
  },
  {
    id: "python-for-data-science",
    title: "Python for Data Science",
    issuer: "Skill India Digital",
    category: "Programming",
    completed: true,
    date: "Mar 2025",
    status: "Completed",
    credentialUrl: `${BASE}certificates/SkillIndia.png`,
  },
  {
    id: "excelerate-data-analytics",
    title: "Excelerate Certificate",
    issuer: "Excelerate",
    category: "Data Analytics",
    completed: true,
    date: null,
    status: "Completed",
    credentialUrl: `${BASE}certificates/Excelerate.png`,
  },
  {
    id: "qspiders-certificate",
    title: "QSpiders Certificate",
    issuer: "QSpiders",
    category: "Data Science",
    completed: true,
    date: null,
    status: "Completed",
    credentialUrl: `${BASE}certificates/QSPIDERS.png`,
  },
  {
    id: "happyinbox-certificate",
    title: "HappyInbox Certificate",
    issuer: "HappyInbox",
    category: "General",
    completed: true,
    date: null,
    status: "Completed",
    credentialUrl: `${BASE}certificates/happyinbox.png`,
  },
  {
    id: "microsoft-power-bi-professional",
    title: "Microsoft Power BI Professional Certificate",
    issuer: "Microsoft",
    category: "Business Intelligence",
    completed: false,
    date: null,
    status: "In Progress",
    credentialUrl: null,
  },
];
