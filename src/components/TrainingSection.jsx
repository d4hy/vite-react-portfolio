import { CalendarDays, GraduationCap, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const trainingHighlights = [
  "Advanced from four months of pre-employment training to a nine-week paid program in November 2026, focused on full-stack development, software testing, and automation.",
  "Completed 108 coding activities and 14 technical evaluations covering Java, object-oriented programming, SQL, RESTful web services, Spring Boot, and Angular.",
  "Built applications with authentication, CRUD operations, input validation, relational database persistence, and REST API integration.",
  "Built Java banking applications backed by PostgreSQL on AWS RDS and set up the React and TypeScript frontend for a five-person banking capstone.",
];

export const TrainingSection = () => (
  <article id="training" className="mt-6 scroll-mt-24 bg-card border border-border rounded-lg p-6 md:p-8 shadow-xs text-left">
    <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div className="flex items-start gap-3">
        <div className="p-3 rounded-full bg-primary/10 text-primary shrink-0">
          <GraduationCap size={22} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-xl md:text-2xl font-semibold">Revature</h3>
          <p className="text-foreground/80 mt-1">Java Full-Stack Developer Training</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 text-sm text-foreground/70 md:shrink-0">
        <span className="inline-flex items-center gap-2 md:justify-end">
          <CalendarDays size={16} aria-hidden="true" />
          Jul. 2026 – Jan. 2027 (expected)
        </span>
        <span className="inline-flex items-center gap-2 md:justify-end">
          <MapPin size={16} aria-hidden="true" />
          Remote
        </span>
      </div>
    </div>
    <ul className="mt-5 space-y-3 list-disc pl-5 marker:text-primary">
      {trainingHighlights.map((highlight) => (
        <li key={highlight} className="text-sm text-foreground leading-relaxed">{highlight}</li>
      ))}
    </ul>
    <div className="mt-6 border-t border-border pt-5">
      <h4 className="font-semibold">Paid Training Projects</h4>
      <ul className="mt-3 space-y-4 text-sm leading-relaxed">
        <li>
          <a className="font-medium text-primary underline underline-offset-4" href="https://github.com/d4hy/project_0">
            Java Console Banking App
          </a>
          <p className="mt-1 text-foreground/80">
            Used JDBC and PostgreSQL on AWS RDS to support joint accounts and atomic transfers. The repository documents 65 passing JUnit and Mockito service tests and 100% service-layer line coverage measured by JaCoCo.
          </p>
        </li>
        <li>
          <Link className="font-medium text-primary underline underline-offset-4" to="/projects/7">
            Spring Boot Banking API
          </Link>
          <p className="mt-1 text-foreground/80">
            Migrated JDBC persistence to Spring Data JPA and verified the integrated API with Postman and Newman.
          </p>
        </li>
      </ul>
    </div>
  </article>
);
