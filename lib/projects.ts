import { notFound } from "next/navigation";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  caseStudy?: {
    title: string;
    sections: {
      heading: string;
      paragraphs?: string[];
      bullets?: string[];
      code?: string;
    }[];
  };
}

const projects: Project[] = [
  {
    slug: "enterprise-ai-modernization",
    title: "Enterprise AI Modernization",
    summary:
      "Design notes for a human-in-the-loop case summary, plus an Angular and TypeScript app that is still the Angular CLI starter. The README names a Spring Boot, Java, and H2 backend; that code is not in the repository.",
    technologies: ["Angular", "TypeScript"],
    githubUrl: "https://github.com/timothyjames-code/enterprise-ai-modernization",
    featured: true,
    caseStudy: {
      title: "What is in the repository",
      sections: [
        {
          heading: "Code",
          paragraphs: [
            "The linked repository's frontend is an Angular and TypeScript app from the Angular CLI. The root component still sets a title signal and renders the CLI placeholder (\"Hello, frontend\" / \"Congratulations! Your app is running.\"). There is no case list, review screen, or summary workflow in the source.",
          ],
        },
        {
          heading: "What the README describes, and what is missing",
          paragraphs: [
            "The README and docs sketch a human-in-the-loop case summary: generate a draft, require a person to accept or reject it, and keep an audit trail. They also name a Spring Boot and Java API, JPA, and a database. The README says H2. docs/tech-decisions.md says PostgreSQL.",
            "That backend is not in the repository. There is no Java source and no Maven or Gradle build. I am not presenting Spring Boot, Java, H2, or PostgreSQL as part of this project.",
          ],
        },
        {
          heading: "Why it is listed",
          paragraphs: [
            "The write-up is a design note about keeping generated text out of the official record until a person approves it. The implementation is not finished. This page is not a completed system.",
          ],
        },
      ],
    },
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    summary: "This site—built to showcase my work, experience, and focus areas.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Shadcn UI"],
    githubUrl: "https://github.com/timothyjames-code/Portfolio",
  },
  {
    slug: "crypto-app",
    title: "Crypto App",
    summary:
      "A Next.js app that loads USD coin market data from the CoinGecko API once, when the page is requested.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/timothyjames-code/Crypto-App",
  },
];

export function getProjects() {
  return projects;
}

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectBySlugOrThrow(slug: string) {
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return project;
}

