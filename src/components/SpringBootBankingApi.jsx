import { Github } from "lucide-react";
import { projectsList } from "../pages/Projects";

const highlights = [
  {
    title: "Persistence Migration",
    description: "Migrated the banking API from JDBC to Spring Data JPA with PostgreSQL hosted on AWS RDS.",
  },
  {
    title: "Registration and Staff Lookup",
    description: "Implemented customer registration, staff lookup, and administrator-only employee registration using data transfer objects and role-based access checks.",
  },
  {
    title: "Account Closure",
    description: "Integrated account endpoints developed by teammates and implemented a PostgreSQL stored procedure that closes zero-balance accounts while preserving ownership history.",
  },
  {
    title: "API Testing",
    description: "Verified the integrated REST API against AWS RDS with Postman and Newman. The team's test run passed 59 requests and 132 assertions.",
  },
];

export const SpringBootBankingApi = () => {
  const project = projectsList.find((item) => item.id === 7);

  return (
    <article className="bg-card p-6 rounded-lg shadow-md border border-border text-left">
      <h2 className="text-3xl font-bold text-center mb-2">{project.title}</h2>
      <p className="text-center text-sm text-foreground/70 mb-6">Revature Project 1 · December 2026</p>

      <div className="flex flex-wrap justify-center gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 text-sm border border-border rounded-full">{tag}</span>
        ))}
      </div>

      <h3 className="text-xl font-bold mt-8 mb-4">What I Built and Tested</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {highlights.map(({ title, description }) => (
          <div key={title} className="border border-border rounded-lg p-4">
            <h4 className="font-semibold mb-1">{title}</h4>
            <p className="text-sm text-foreground leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-primary underline underline-offset-4">
        <Github size={18} aria-hidden="true" /> Spring Boot Source Code
      </a>
    </article>
  );
};
