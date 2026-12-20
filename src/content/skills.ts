import type { IconName } from "@/components/icon";

export type Skill = { name: string; icon: IconName };
export type SkillGroup = { name: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    name: "Mobile",
    skills: [
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
      { name: "React Native", icon: "react" },
      { name: "Expo", icon: "expo" },
    ],
  },
  {
    name: "Frontend",
    skills: [
      { name: "React", icon: "react" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Redux Toolkit", icon: "redux" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "HTML", icon: "html5" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express", icon: "express" },
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Socket.IO", icon: "socketdotio" },
      { name: "REST APIs", icon: "api" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Prisma", icon: "prisma" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    name: "AI",
    skills: [
      { name: "Skill embeddings", icon: "embeddings" },
      { name: "FAISS", icon: "search" },
      { name: "Gemini API", icon: "googlegemini" },
      { name: "Recommendation with cosine similarity", icon: "similarity" },
    ],
  },
  {
    name: "DevOps and testing",
    skills: [
      { name: "Docker", icon: "docker" },
      { name: "Jenkins", icon: "jenkins" },
      { name: "Selenium", icon: "selenium" },
    ],
  },
  {
    name: "Tools",
    skills: [
      { name: "Git", icon: "git" },
      { name: "Postman", icon: "postman" },
      { name: "Android Studio", icon: "androidstudio" },
      { name: "VS Code", icon: "code" },
    ],
  },
];

/** Shown separately and more quietly than the groups above. */
export const alsoLearned: Skill[] = [
  { name: "Next.js", icon: "nextdotjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Redis", icon: "redis" },
  { name: "Kubernetes", icon: "kubernetes" },
];
