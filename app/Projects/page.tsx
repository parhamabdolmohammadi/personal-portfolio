import type { Metadata } from "next";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import ProjectCard from "../Components/ProjectCard";
import { projects } from "../Components/projectsData";
import { contact } from "../Components/contactData";

export const metadata: Metadata = {
  title: "Projects | Parham Abdolmohammadi",
  description:
    "Things I've built: full-stack web apps, an AI help desk, an Android app and a board game AI.",
};

// Projects with a live demo first; each group keeps its newest-first order.
const ordered = [...projects].sort(
  (a, b) => Number(Boolean(b.live)) - Number(Boolean(a.live)),
);

const ProjectsPage = () => {
  return (
    <main className="relative isolate overflow-hidden px-6 pt-16 pb-24 sm:pt-20">
      {/* Soft cyan glow at the top */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-125 w-225 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <h1 className="text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <span className="bg-linear-to-r from-logo-from to-logo-to bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-foreground/70">
            Things I&apos;ve built, from full-stack web apps and an AI help desk
            to an Android app and a board game AI. Click a project for the
            details.
          </p>
        </header>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ordered.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <p className="mt-14 text-center text-foreground/65">
          More on GitHub:{" "}
          <a
            href={`https://github.com/${contact.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-brand hover:underline"
          >
            <GitHubLogoIcon width="15" height="15" aria-hidden />
            {contact.github}
          </a>
        </p>
      </div>
    </main>
  );
};

export default ProjectsPage;
