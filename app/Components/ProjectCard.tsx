"use client";

import Image from "next/image";
import { Dialog } from "@radix-ui/themes";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  CodeIcon,
  Cross2Icon,
  DesktopIcon,
  ExternalLinkIcon,
  PlayIcon,
  GitHubLogoIcon,
  LockClosedIcon,
  MagicWandIcon,
  MobileIcon,
  PersonIcon,
  StarFilledIcon,
} from "@radix-ui/react-icons";
import type { Project } from "./projectsData";

// Icon for the kind of app: AI, Android, desktop, or web.
const CategoryIcon = ({
  category,
  size,
}: {
  category: string;
  size: number;
}) => {
  const props = { width: size, height: size, "aria-hidden": true };
  if (category.includes("AI") || category.includes("Machine learning"))
    return <MagicWandIcon {...props} />;
  if (category.includes("Android")) return <MobileIcon {...props} />;
  if (category.includes("Desktop")) return <DesktopIcon {...props} />;
  return <CodeIcon {...props} />;
};

const primaryButton =
  "flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-logo-from to-logo-to px-5 py-2.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90";
const secondaryButton =
  "flex items-center justify-center gap-2 rounded-xl border border-foreground/20 px-5 py-2.5 font-medium transition-colors hover:border-brand/50 hover:bg-brand/5";

const kindLabel = {
  Personal: "Personal project",
  Team: "Team project",
  Course: "Course project",
} as const;

// A project card. Clicking it opens a pop-up with the details.
const ProjectCard = ({ project }: { project: Project }) => {
  const picture = project.image ?? project.demo?.poster;

  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <button
          type="button"
          className={`group h-full w-full cursor-pointer rounded-2xl text-left transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${
            project.featured
              ? "bg-linear-to-r from-logo-from to-logo-to p-px shadow-[0_0_40px_-12px] shadow-logo-to/50"
              : ""
          }`}
        >
          <div
            className={`flex h-full flex-col p-6 ${
              project.featured
                ? "rounded-[calc(1rem-1px)] bg-background/95"
                : "rounded-2xl border border-foreground/10 bg-surface/50 transition-colors group-hover:border-brand/40 group-hover:bg-brand/5"
            }`}
          >
            {/* Screenshot of the live site, or the demo video's cover */}
            {picture && (
              <div className="relative mb-5 aspect-video overflow-hidden rounded-xl bg-foreground/5 ring-1 ring-foreground/10">
                <Image
                  src={picture}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            )}
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-r from-logo-from to-logo-to text-brand-foreground shadow-lg shadow-logo-to/20">
                <CategoryIcon category={project.category} size={20} />
              </span>
              <span className="flex flex-wrap justify-end gap-2 text-xs">
                {project.featured && (
                  <span className="flex items-center gap-1 rounded-full bg-linear-to-r from-logo-from to-logo-to px-2.5 py-1 font-semibold text-brand-foreground">
                    <StarFilledIcon width="11" height="11" aria-hidden />
                    Featured
                  </span>
                )}
                {project.live && (
                  <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-emerald-300">
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-emerald-400"
                    />
                    Live
                  </span>
                )}
                {project.demo && (
                  <span className="flex items-center gap-1 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-1 text-brand">
                    <PlayIcon width="11" height="11" aria-hidden />
                    Demo video
                  </span>
                )}
                <span className="rounded-full border border-foreground/15 px-2.5 py-1 text-foreground/65">
                  {project.year}
                </span>
              </span>
            </div>

            <p className="mt-5 text-xs font-semibold tracking-widest text-brand uppercase">
              {project.category}
            </p>
            <h3 className="mt-2 text-xl font-bold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-2 leading-relaxed text-foreground/70">
              {project.tagline}
            </p>

            <ul
              className="mt-5 flex flex-wrap gap-1.5"
              aria-label="Technologies"
            >
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md bg-foreground/5 px-2 py-1 text-xs text-foreground/75 ring-1 ring-foreground/10"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center justify-between pt-6 text-sm">
              <span className="text-foreground/55">
                {kindLabel[project.kind]}
              </span>
              <span className="flex items-center gap-1.5 font-medium text-brand">
                More details
                <ArrowRightIcon
                  width="14"
                  height="14"
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </div>
        </button>
      </Dialog.Trigger>

      <Dialog.Content
        maxWidth="680px"
        className="relative border border-foreground/10 bg-background! text-foreground"
      >
        <Dialog.Close>
          <button
            type="button"
            aria-label="Close"
            className="absolute top-4 right-4 flex size-9 cursor-pointer items-center justify-center rounded-full text-foreground/60 transition-colors hover:bg-foreground/10 hover:text-foreground"
          >
            <Cross2Icon width="18" height="18" aria-hidden />
          </button>
        </Dialog.Close>

        <div className="flex items-center gap-4 pr-10">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-r from-logo-from to-logo-to text-brand-foreground">
            <CategoryIcon category={project.category} size={22} />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold tracking-widest text-brand uppercase">
              {project.category}
            </p>
            <Dialog.Title className="m-0! mt-1! text-2xl font-bold tracking-tight">
              {project.title}
            </Dialog.Title>
          </div>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2 text-sm text-foreground/75">
          <li className="flex items-center gap-1.5 rounded-full border border-foreground/15 px-3 py-1">
            <CalendarIcon width="13" height="13" aria-hidden />
            {project.year}
          </li>
          <li className="flex items-center gap-1.5 rounded-full border border-foreground/15 px-3 py-1">
            <PersonIcon width="13" height="13" aria-hidden />
            {project.team ?? kindLabel[project.kind]}
          </li>
        </ul>

        {/* Demo video. preload="none" so the video only downloads when
            someone presses play. */}
        {project.demo && (
          <video
            controls
            preload="none"
            playsInline
            poster={project.demo.poster}
            className="mt-5 aspect-video w-full rounded-xl bg-black ring-1 ring-foreground/10"
          >
            <source src={project.demo.video} type="video/mp4" />
            Your browser can&apos;t play this video.{" "}
            <a href={project.demo.video} className="text-brand underline">
              Download the demo
            </a>
            .
          </video>
        )}

        {/* Screenshot; opens the live site */}
        {project.image && project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the live ${project.title} site`}
            className="group relative mt-5 block aspect-video overflow-hidden rounded-xl ring-1 ring-foreground/10"
          >
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              fill
              sizes="(min-width: 720px) 630px, 90vw"
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="flex items-center gap-2 rounded-xl bg-linear-to-r from-logo-from to-logo-to px-5 py-2.5 font-semibold text-brand-foreground">
                Open live demo
                <ExternalLinkIcon width="15" height="15" aria-hidden />
              </span>
            </span>
          </a>
        )}

        <Dialog.Description className="mt-5! leading-relaxed text-foreground/80">
          {project.summary}
        </Dialog.Description>

        {/* Optional numbered walkthrough, e.g. "How matching works" */}
        {project.steps && (
          <>
            <h4 className="mt-7 text-sm font-semibold tracking-wider text-foreground/55 uppercase">
              {project.steps.title}
            </h4>
            <ol className="mt-4 space-y-4">
              {project.steps.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-linear-to-r from-logo-from to-logo-to text-sm font-bold text-brand-foreground"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{step.title}</p>
                    <p className="mt-1 leading-relaxed text-foreground/75">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}

        {/* What I personally built, for team projects */}
        {project.contributions && (
          <div className="mt-7 rounded-xl border border-brand/25 bg-brand/5 p-5">
            <h4 className="text-sm font-semibold tracking-wider text-brand uppercase">
              My contributions
            </h4>
            <ul className="mt-3 space-y-3">
              {project.contributions.map((item) => {
                // "Built X. Details..." -> bold first sentence, then the details
                const [lead, ...rest] = item.split(/(?<=\.)\s/);
                return (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <StarFilledIcon
                      width="14"
                      height="14"
                      aria-hidden
                      className="mt-1.5 shrink-0 text-brand"
                    />
                    <span className="text-foreground/80">
                      <strong className="font-semibold text-foreground">
                        {lead}
                      </strong>{" "}
                      {rest.join(" ")}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <h4 className="mt-7 text-sm font-semibold tracking-wider text-foreground/55 uppercase">
          {project.featuresTitle ?? "What it does"}
        </h4>
        <ul className="mt-3 space-y-2.5">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-3 leading-relaxed">
              <CheckIcon
                width="18"
                height="18"
                aria-hidden
                className="mt-0.5 shrink-0 text-brand"
              />
              <span className="text-foreground/85">{feature}</span>
            </li>
          ))}
        </ul>

        <h4 className="mt-7 text-sm font-semibold tracking-wider text-foreground/55 uppercase">
          Built with
        </h4>
        <dl className="mt-3 space-y-3">
          {project.stack.map(({ area, items }) => (
            <div key={area} className="sm:flex sm:gap-4">
              <dt className="shrink-0 pt-1 text-sm text-foreground/60 sm:w-32">
                {area}
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5 sm:mt-0">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-brand/10 px-2 py-1 text-xs text-brand ring-1 ring-brand/20"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        {/* The live demo is the main button when there is one; otherwise
            the GitHub link is. */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className={primaryButton}
            >
              Open live demo
              <ExternalLinkIcon width="15" height="15" aria-hidden />
            </a>
          )}
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className={project.live ? secondaryButton : primaryButton}
            >
              <GitHubLogoIcon width="16" height="16" aria-hidden />
              View code on GitHub
            </a>
          ) : (
            !project.live && (
              <p className="flex items-center gap-2 text-sm text-foreground/60">
                <LockClosedIcon width="14" height="14" aria-hidden />
                The code is in a private repository.
              </p>
            )
          )}
        </div>
      </Dialog.Content>
    </Dialog.Root>
  );
};

export default ProjectCard;
