import { existsSync } from "node:fs";
import path from "node:path";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircledIcon,
  DownloadIcon,
  EnvelopeClosedIcon,
  GitHubLogoIcon,
  LinkedInLogoIcon,
  ReaderIcon,
} from "@radix-ui/react-icons";
import ParticlePortrait from "./ParticlePortrait";
import Stars from "./Stars";
import { contact } from "./contactData";
import { topSkills } from "./skillsData";

// What you do, shown under your name.
const roles = ["Junior Full-Stack Developer", "Machine Learning"];

// Short credentials with an icon each.
const credentials = [
  {
    icon: ReaderIcon,
    text: "BCIT Computer Systems Technology, AI & ML Option, with Distinction",
  },
  { icon: CheckCircledIcon, text: "AWS Certified Cloud Practitioner" },
];

// Small icon links next to the buttons (only the ones filled in contactData.ts).
const socials = [
  {
    label: "GitHub",
    href: `https://github.com/${contact.github}`,
    show: contact.github,
    icon: GitHubLogoIcon,
  },
  {
    label: "LinkedIn",
    href: `https://www.linkedin.com/in/${contact.linkedin}`,
    show: contact.linkedin,
    icon: LinkedInLogoIcon,
  },
  {
    label: "Email",
    href: `mailto:${contact.email}`,
    show: contact.email,
    icon: EnvelopeClosedIcon,
  },
].filter((social) => social.show);

// The "Download Résumé" button only shows once public/resume.pdf exists.
const hasResume = existsSync(path.join(process.cwd(), "public", "resume.pdf"));

const Hero = () => {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Soft cyan glow in the background */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-125 w-225 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-12 sm:pt-16 md:grid-cols-2 md:gap-12 md:pt-12">
        {/* Text (below the picture on mobile, on the left on desktop) */}
        <div className="order-2 flex min-w-0 flex-col items-center pb-16 text-center md:order-1 md:items-start md:py-16 md:text-left">
          {/* Small label */}
          <p className="rounded-full border border-brand/30 bg-brand/10 px-4 py-1 text-sm font-medium text-brand">
            Software Developer
          </p>

          {/* Name */}
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="bg-linear-to-r from-logo-from to-logo-to bg-clip-text text-transparent">
              Parham Abdolmohammadi
            </span>
          </h1>

          {/* Roles, e.g. "Junior Full-Stack Developer · Machine Learning" */}
          {/* Each role stays whole. On phones and tablets they stack on two
              lines with no dot; on wider screens they share one line. */}
          <p className="mt-4 flex flex-wrap justify-center gap-x-2 text-xl font-medium text-foreground/90 sm:text-2xl md:justify-start md:text-xl">
            {roles.map((role, i) => (
              <span key={role} className="whitespace-nowrap">
                {i > 0 && (
                  <span
                    aria-hidden
                    className="mr-2 hidden text-brand min-[540px]:inline md:hidden lg:inline"
                  >
                    ·
                  </span>
                )}
                {role}
              </span>
            ))}
          </p>

          {/* Intro */}
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-foreground/70">
            I build backend APIs and full-stack web applications with Python,
            TypeScript, and PostgreSQL, and I&apos;m growing my skills in
            machine learning and cloud deployment.
          </p>

          {/* Credentials */}
          <ul className="mt-5 flex flex-col gap-2 text-sm text-foreground/80">
            {credentials.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-center justify-center gap-2 md:justify-start"
              >
                <Icon
                  width="16"
                  height="16"
                  aria-hidden
                  className="shrink-0 text-brand"
                />
                {text}
              </li>
            ))}
          </ul>

          {/* Top skills (marked `top: true` in skillsData.ts) */}
          <div className="mt-7 flex w-full flex-col items-center gap-3 md:items-start">
            <p className="text-xs font-medium tracking-widest text-foreground/50 uppercase">
              Top skills
            </p>
            <ul className="flex max-w-xl flex-wrap justify-center gap-2 md:justify-start">
              {topSkills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-2 rounded-lg border border-foreground/10 bg-surface/60 px-3 py-1 text-sm text-foreground/80"
                >
                  {skill.name}
                  <Stars count={skill.stars} className="text-[10px]" />
                </li>
              ))}
            </ul>
          </div>

          {/* Buttons + social icons */}
          <div className="mt-9 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row md:items-center">
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/Projects"
                className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-logo-from to-logo-to px-6 py-3 font-semibold text-brand-foreground shadow-[0_0_24px_-4px] shadow-logo-to/50 transition-opacity hover:opacity-90 active:opacity-80"
              >
                View Projects
                <ArrowRightIcon width="16" height="16" />
              </Link>
              {hasResume ? (
                <a
                  href="/resume.pdf"
                  download
                  className="flex items-center justify-center gap-2 rounded-xl border border-foreground/20 px-6 py-3 font-medium transition-colors hover:border-brand/50 hover:bg-brand/5"
                >
                  <DownloadIcon width="16" height="16" />
                  Download Résumé
                </a>
              ) : (
                <a
                  href="#contact"
                  className="flex items-center justify-center gap-2 rounded-xl border border-foreground/20 px-6 py-3 font-medium transition-colors hover:border-brand/50 hover:bg-brand/5"
                >
                  Get in touch
                </a>
              )}
            </div>

            {/* GitHub, LinkedIn, Email */}
            <ul className="flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(!href.startsWith("mailto:") && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                    className="flex size-11 items-center justify-center rounded-xl border border-foreground/15 text-foreground/80 transition-colors hover:border-brand/50 hover:bg-brand/10 hover:text-brand"
                  >
                    <Icon width="18" height="18" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Picture (on top on mobile, on the right on desktop). Its width
            follows the screen: 85% of a phone screen (up to 384px), then
            the full column on tablets and desktop. */}
        <div className="relative order-1 mx-auto w-[85%] min-w-0 max-w-sm md:order-2 md:mx-0 md:w-full md:max-w-md md:self-center md:justify-self-end lg:max-w-lg">
          {/* Cyan glow behind the picture */}
          <div
            aria-hidden
            className="absolute inset-x-[10%] top-[15%] bottom-[10%] -z-10 rounded-full bg-brand/20 blur-3xl"
          />
          {/* Portrait made of dots that scatter under the mouse or finger.
              It trims the empty space above the head by itself, and on
              phones it downloads a smaller copy of the picture. */}
          <ParticlePortrait />
        </div>
      </div>
    </section>
  );
};

export default Hero;
