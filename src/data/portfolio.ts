export const navLinks = ["About", "Skills", "Projects", "Education", "Contact"];

export const skills = [
  {
    category: "Languages",
    items: ["Python 3", "JavaScript", "TypeScript", "C++", "Java"],
  },
  {
    category: "Frontend",
    items: ["React 18", "Next.js", "Vite", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["FastAPI", "Flask", "REST APIs", "Async Python", "Pydantic v2", "Uvicorn"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "GitHub Actions", "GCP", "Cloud Run", "Vertex AI"],
  },
  {
    category: "AI Tools",
    items: ["Gemini API", "Stable Diffusion", "Vertex AI"],
  },
  {
    category: "Core Concepts",
    items: ["DSA", "OOP", "DBMS", "System Design"],
  },
];

export const projects = [
  {
    name: "Story Vision",
    subtitle: "AI Story & Image Generator",
    description:
      "Full-stack AI content platform with a React 18 frontend and async FastAPI backend. Integrates Gemini API and Stable Diffusion to synchronize text and image generation pipelines. Containerized with Docker and shipped with a CI/CD pipeline via GitHub Actions.",
    tags: ["React 18", "FastAPI", "Gemini API", "Stable Diffusion", "Docker", "GitHub Actions"],
    github: null as string | null,
    demo: null as string | null,
  },
  {
    name: "AI Question Paper Generator",
    subtitle: "AI-Driven Educational Tool",
    description:
      "Backend system for AI-driven question paper generation using Gemini API with prompt engineering. Features multi-user authentication, row-level data access control, optimized MySQL queries, and dynamic PDF export support.",
    tags: ["Flask", "MySQL", "Gemini API", "PostgreSQL"],
    github: null as string | null,
    demo: null as string | null,
  },
];

export const education = [
  {
    institution: "Vishwakarma Institute of Technology",
    location: "Pune, India",
    degree: "B.Tech in Information Technology",
    grade: "CGPA: 8.50",
    period: "2023 – Present",
  },
];

export const extras = [
  "Solved 200+ DSA problems on LeetCode and Codeforces — arrays, graphs, dynamic programming, and recursion.",
  "Completed Deep Learning Specialization (Coursera).",
  "Languages: English, Marathi, Kannada, Hindi.",
];
