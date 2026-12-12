import { Github } from "lucide-react";
import { projectsList } from "../pages/Projects";

export const SpringJobApplicationTracker = () => {
  const project = projectsList.find((item) => item.id === 8);

  return (
    <article className="bg-card p-6 rounded-lg shadow-md border border-border text-left">
      <h2 className="text-3xl font-bold text-center mb-4">{project.title}</h2>
      <p className="leading-relaxed mb-5">
        I built a React and TypeScript workspace for saving job listings and moving applications through a Kanban board.
        A Spring Boot REST API persists users, boards, columns, and jobs through Spring Data JPA.
      </p>
      <ul className="space-y-3 list-disc pl-5 marker:text-primary text-sm leading-relaxed">
        <li>Implemented JWT authentication with Spring Security, job editing and ordering, and JSON backup export and import.</li>
        <li>Used a file-backed H2 database by default, with a PostgreSQL profile and a Docker Compose setup for local development.</li>
        <li>Added optional integrations and an offline mode for local demos and tests. The public repository documents 68 passing backend tests.</li>
      </ul>
      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-primary underline underline-offset-4">
        <Github size={18} aria-hidden="true" /> View Source Code
      </a>
    </article>
  );
};
