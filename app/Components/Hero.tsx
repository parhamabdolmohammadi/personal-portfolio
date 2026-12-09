import Link from "next/link";
import { ArrowRightIcon, DownloadIcon } from "@radix-ui/react-icons";

const skills = ["Python", "TypeScript", "PostgreSQL"];

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Soft glow in the logo color behind the text */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand/15 blur-3xl"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center sm:py-32">
        {/* Role */}
        <p className="rounded-full border border-brand/30 bg-brand/10 px-4 py-1 text-sm font-medium text-brand">
          Software Developer
        </p>

        {/* Name */}
        <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          Hi, I&apos;m <span className="text-brand">Parham Abdolmohammadi</span>
        </h1>

        {/* Intro */}
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/70 sm:text-xl">
          I build backend APIs and full-stack web applications with Python,
          TypeScript, and PostgreSQL. I&apos;m a BCIT Computer Systems
          Technology graduate.
        </p>

        {/* Tech stack */}
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="rounded-lg border border-foreground/15 px-3 py-1 text-sm text-foreground/80"
            >
              {skill}
            </li>
          ))}
        </ul>

        {/* Buttons */}
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/Projects"
            className="flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-medium text-white shadow-sm transition-opacity hover:opacity-90 active:opacity-80"
          >
            View Projects
            <ArrowRightIcon width="16" height="16" />
          </Link>
          <a
            href="/resume.pdf"
            download
            className="flex items-center justify-center gap-2 rounded-xl border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-foreground/5"
          >
            <DownloadIcon width="16" height="16" />
            Download Résumé
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
