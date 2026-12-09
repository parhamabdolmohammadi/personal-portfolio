import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, DownloadIcon } from "@radix-ui/react-icons";
import portrait from "../../public/my-animated-pic.png";

const skills = ["Python", "TypeScript", "PostgreSQL"];

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Soft cyan glow in the background */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-12 sm:pt-16 md:grid-cols-2 md:gap-12 md:pt-12">
        {/* Text (below the picture on mobile, on the left on desktop) */}
        <div className="order-2 flex flex-col items-center pb-16 text-center md:order-1 md:items-start md:py-16 md:text-left">
          {/* Role */}
          <p className="rounded-full border border-brand/30 bg-brand/10 px-4 py-1 text-sm font-medium text-brand">
            Software Developer
          </p>

          {/* Name */}
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-brand to-brand-deep bg-clip-text text-transparent">
              Parham Abdolmohammadi
            </span>
          </h1>

          {/* Intro */}
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70">
            I build backend APIs and full-stack web applications with Python,
            TypeScript, and PostgreSQL. I&apos;m a BCIT Computer Systems
            Technology graduate.
          </p>

          {/* Tech stack */}
          <ul className="mt-6 flex flex-wrap justify-center gap-2 md:justify-start">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-lg border border-brand/20 bg-surface/60 px-3 py-1 text-sm text-foreground/80"
              >
                {skill}
              </li>
            ))}
          </ul>

          {/* Buttons */}
          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/Projects"
              className="flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-medium text-brand-foreground shadow-[0_0_24px_-4px] shadow-brand/50 transition-opacity hover:opacity-90 active:opacity-80"
            >
              View Projects
              <ArrowRightIcon width="16" height="16" />
            </Link>
            <a
              href="/resume.pdf"
              download
              className="flex items-center justify-center gap-2 rounded-xl border border-foreground/20 px-6 py-3 font-medium transition-colors hover:border-brand/50 hover:bg-brand/5"
            >
              <DownloadIcon width="16" height="16" />
              Download Résumé
            </a>
          </div>
        </div>

        {/* Picture (on top on mobile, on the right on desktop) */}
        <div className="relative order-1 mx-auto w-full max-w-[280px] sm:max-w-sm md:order-2 md:mx-0 md:max-w-md md:self-end md:justify-self-end lg:max-w-lg">
          {/* Cyan glow behind the picture */}
          <div
            aria-hidden
            className="absolute inset-x-[10%] top-[15%] bottom-[10%] -z-10 rounded-full bg-brand/20 blur-3xl"
          />
          {/* The picture file has ~20% empty space above the head.
              This box has the shape of the picture *without* that strip,
              and object-bottom keeps the person while trimming the top. */}
          <div className="aspect-[1091/1150] overflow-hidden">
            <Image
              src={portrait}
              alt="Portrait of Parham Abdolmohammadi"
              preload
              sizes="(min-width: 1024px) 512px, (min-width: 768px) 448px, 384px"
              className="h-full w-full object-cover object-bottom"
              // Fade the bottom edge into the page instead of a hard cut
              style={{
                maskImage:
                  "linear-gradient(to bottom, black 70%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
