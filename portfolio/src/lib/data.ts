// All page content lives here, so you can edit the site without touching components.
// Only statements you have confirmed should be in this file. Items marked TODO need your input.

export type Role = {
  org: string;
  title: string;
  period?: string; // TODO: add dates for each role (left out because they weren't provided)
  summary: string;
  points?: string[];
  current?: boolean;
  tags: string[];
};

export type Project = {
  slug: string;
  title: string;
  status: "Live" | "In progress" | "Research";
  category: string;
  summary: string;
  details?: string[];
  stack: string[];
  tags: string[]; // must match skill names below
  featured?: boolean;
  link?: { href: string; label: string };
};

export type Publication = {
  kind: string;
  venue: string;
  year: string;
  role: string;
  title?: string; // TODO: add the exact titles
  doi: string;
};

export const now: string[] = [
  "Shipping T-Lite to clients at Powerledger",
  "Starting an MRes at CQUniversity Australia in March 2027",
  "Working on a chest X-ray adversarial robustness paper",
];

export const roles: Role[] = [
  {
    org: "Powerledger",
    title: "Project Analyst",
    current: true,
    summary:
      "Powerledger is an Australian energy-tech company building peer-to-peer energy trading software. My work there spans product ownership, forecasting pipelines and hands-on software engineering.",
    points: [
      "Product owner and core developer on Transactive Lite (T-Lite), the company's peer-to-peer energy trading platform.",
      "Built its forecasting features.",
      "Handle its deployment and DevOps.",
    ],
    // Only general wording: Powerledger asked that no internal details (stack, costs, results) be public.
    tags: ["Product ownership", "DevOps", "Time-series forecasting"],
  },
  {
    org: "ReliSource",
    title: "Business Analyst and Project Manager",
    summary:
      "Worked on eCOA (electronic clinical outcome assessment) systems, as part of the extended engineering and technology implementation team for the client WCG.",
    tags: ["Requirements analysis", "Project management"],
  },
  {
    org: "Selise Digital Platforms",
    title: "Business Analyst and Product Manager",
    summary:
      "Led the website revamp for Ron Orp AG, a Swiss urban community media platform (news, listings, advertisements, newsletters and campaigns) with 400K+ users. Also ran shorter requirement-analysis engagements for other clients.",
    tags: ["Requirements analysis", "Product ownership", "Project management"],
  },
  {
    org: "Robi Axiata (via Tech360)",
    title: "Contractor",
    summary: "Contract work for Robi Axiata through Tech360.",
    tags: [],
  },
];

export const education = [
  {
    school: "CQUniversity Australia",
    degree: "Master of Research (MRes)",
    note: "Starting March 2027. Research on the robustness of deep learning models for solar forecasting.",
  },
  {
    school: "American International University-Bangladesh (AIUB)",
    degree: "BSc in Computer Science and Engineering",
    note: "CGPA 3.61 / 4.00. Alongside my degree I taught O-level and A-level students and assisted in the lab for the Operating Systems course.",
  },
];

export const skillGroups: { name: string; skills: string[] }[] = [
  {
    name: "Machine learning",
    skills: [
      "Time-series forecasting",
      "LightGBM",
      "CNN-LSTM",
      "Temporal Fusion Transformer",
      "Adversarial robustness",
      "Neural network optimisation",
      "LoRA / QLoRA",
    ],
  },
  {
    name: "Engineering",
    skills: [
      "Python",
      "Flask",
      "Django",
      "React",
      "Next.js",
      "Laravel",
      "PostgreSQL",
      "Google Cloud",
      "DevOps",
      "Solana",
    ],
  },
  {
    name: "Product and delivery",
    skills: ["Product ownership", "Requirements analysis", "Project management", "Technical writing"],
  },
];

export const projects: Project[] = [
  {
    slug: "t-lite",
    title: "T-Lite (Transactive Lite)",
    status: "Live",
    category: "Energy software",
    featured: true,
    summary:
      "Powerledger's peer-to-peer energy trading platform, now offered to clients. I work on it as product owner and core developer, and handle its forecasting features and deployment.",
    link: {
      href: "https://powerledger.io/media/introducing-transactive-lite-a-faster-path-to-peer-to-peer-energy-trading/",
      label: "Read Powerledger's announcement",
    },
    stack: [],
    tags: ["Product ownership", "DevOps", "Time-series forecasting"],
  },
  {
    slug: "solar-robustness",
    title: "Robustness of solar irradiance forecasting",
    status: "Research",
    category: "Research",
    featured: true,
    summary:
      "A comparative study of CNN-LSTM with attention and the Temporal Fusion Transformer for short-term solar irradiance forecasting. The question: aggregate accuracy metrics can look good while models fail badly under specific conditions or small adversarial perturbations, so how should forecasts be evaluated?",
    details: [
      "Uses data from the SURFRAD network of measurement stations.",
      "Evaluation covers regime-conditional performance as well as adversarial perturbations.",
      "Ongoing work for my MRes at CQUniversity.",
    ],
    stack: ["Python", "SURFRAD data"],
    tags: ["Time-series forecasting", "CNN-LSTM", "Temporal Fusion Transformer", "Adversarial robustness", "Python"],
  },
  {
    slug: "cxr-robustness",
    title: "Adversarial robustness for chest X-ray models",
    status: "Research",
    category: "Research",
    featured: true,
    summary:
      "Studying how adversarial perturbations affect chest X-ray classifiers, with an emphasis on statistically sound evaluation: multi-seed runs and confidence intervals.",
    details: ["Paper in preparation."],
    stack: ["Python"],
    tags: ["Adversarial robustness", "Python"],
  },
];

export const interests = [
  {
    title: "Adversarial robustness",
    text: "How small, deliberate changes to an input can break a model that otherwise looks accurate, and how to evaluate for it properly.",
  },
  {
    title: "Solar and energy forecasting",
    text: "Short-term irradiance and load forecasting with hybrid architectures such as CNN-LSTM and the Temporal Fusion Transformer.",
  },
  {
    title: "Neural network optimisation",
    text: "How training algorithms such as Levenberg–Marquardt and BFGS compare in practice.",
  },
  {
    title: "Parameter-efficient fine-tuning",
    text: "Adapting large models cheaply with methods such as LoRA and QLoRA.",
  },
];

export const publications: Publication[] = [
  {
    kind: "Conference paper",
    venue: "IEEE ICCIT 2025",
    year: "2025",
    role: "Second author",
    // title: "TODO",
    doi: "10.1109/ICCIT68739.2025.11491696",
  },
  {
    kind: "Book chapter",
    venue: "IGI Global",
    year: "",
    role: "Third author",
    // title: "TODO",
    doi: "10.4018/978-1-6684-3894-7.ch008",
  },
];

export const service = ["Peer reviewer, SAGE Open"];
