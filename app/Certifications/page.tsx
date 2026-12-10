import type { Metadata } from "next";
import Image from "next/image";
import {
  BookmarkIcon,
  CalendarIcon,
  StarFilledIcon,
  CheckCircledIcon,
  ExternalLinkIcon,
} from "@radix-ui/react-icons";
import {
  education,
  featuredCertificate as aws,
  allCertificates,
  certificateGroups,
} from "../Components/certificationsData";

export const metadata: Metadata = {
  title: "Certifications | Parham Abdolmohammadi",
  description:
    "Courses I've completed in full-stack web development, AI development, design patterns, programming languages, data structures and algorithms, and databases.",
};

// "2026-12-04" or "2026-12" -> "Dec 2026". UTC so the month never shifts
// by time zone.
const formatDate = (date: string) =>
  new Date(
    `${date.length === 7 ? `${date}-01` : date}T00:00:00Z`,
  ).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

// Newest first, for the "Latest" badge and the stats.
const newestFirst = [...allCertificates].sort((a, b) =>
  b.date.localeCompare(a.date),
);
const latestFiles = new Set(newestFirst.slice(0, 2).map((c) => c.file));
const firstYear = newestFirst.at(-1)?.date.slice(0, 4);

const stats = [
  { value: allCertificates.length, label: "Certificates" },
  { value: certificateGroups.length, label: "Areas" },
  { value: firstYear, label: "Learning since" },
];

// Positions for the three fanned pictures in the heading (back to front).
const fanned = [
  "-translate-x-[78%] -translate-y-[58%] -rotate-8",
  "-translate-x-[22%] -translate-y-[42%] rotate-6",
  "-translate-x-1/2 -translate-y-1/2 rotate-0",
];

// Preview picture of each certificate, made from its PDF:
// public/certificates/previews/<same name>.webp
const previewOf = (file: string) =>
  `/certificates/previews/${file.replace(/\.pdf$/, ".webp")}`;

// "Data structures & algorithms" -> "data-structures-algorithms" (for ids)
const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const heroStack = [newestFirst[0].file, newestFirst[1].file, aws.file];

const CertificationsPage = () => {
  return (
    <main className="relative isolate overflow-hidden px-6 pt-16 pb-24 sm:pt-20">
      {/* Soft cyan glow at the top */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-125 w-225 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl"
      />

      <div className="mx-auto max-w-6xl">
        {/* Heading: text on the left, fanned certificate pictures on the right */}
        <header className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div className="text-center lg:text-left">
            <h1 className="text-[2.6rem] leading-[1.05] font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Certifications{" "}
              <span className="bg-linear-to-r from-logo-from to-logo-to bg-clip-text whitespace-nowrap text-transparent">
                &amp; Education
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground/70 lg:mx-0">
              A BCIT diploma with distinction, an AWS certification, and courses
              from web fundamentals to full-stack apps, design patterns,
              algorithms, and AI-powered apps.
            </p>

            {/* Stats, separated by thin lines */}
            <dl className="mx-auto mt-8 flex max-w-md justify-center divide-x divide-foreground/15 lg:mx-0 lg:justify-start">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col-reverse px-5 first:pl-0 last:pr-0"
                >
                  <dt className="mt-1 text-xs tracking-wider text-foreground/55 uppercase">
                    {label}
                  </dt>
                  <dd className="bg-linear-to-r from-logo-from to-logo-to bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Jump links to each area */}
            <nav aria-label="Certificate areas" className="mt-8">
              <ul className="flex flex-wrap justify-center gap-2 lg:justify-start">
                {certificateGroups.map((group) => (
                  <li key={group.title}>
                    <a
                      href={`#${slug(group.title)}`}
                      className="block rounded-full border border-foreground/15 px-3 py-1 text-sm text-foreground/75 transition-colors hover:border-brand/50 hover:bg-brand/10 hover:text-brand"
                    >
                      {group.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Three real certificate pictures, fanned out like a hand of cards */}
          <div
            aria-hidden
            className="relative mx-auto aspect-4/3 w-full max-w-md lg:max-w-none"
          >
            <div className="absolute inset-[15%] -z-10 rounded-full bg-brand/20 blur-3xl" />
            {heroStack.map((file, i) => (
              <div
                key={file}
                className={`absolute top-1/2 left-1/2 aspect-720/565 w-[68%] overflow-hidden rounded-xl shadow-2xl ring-1 shadow-black/50 ring-white/10 ${fanned[i]}`}
              >
                <Image
                  src={previewOf(file)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 340px, 68vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </header>

        {/* Featured: BCIT diploma */}
        <section
          aria-labelledby="education"
          className="relative mt-20 overflow-hidden rounded-3xl bg-linear-to-r from-logo-from to-logo-to p-px shadow-[0_0_40px_-12px] shadow-logo-to/50"
        >
          <div className="flex flex-col gap-6 rounded-[calc(1.5rem-1px)] bg-background/95 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            {/* Diploma picture (signatures blurred in this copy) */}
            <div className="relative mx-auto aspect-3/4 w-48 shrink-0 overflow-hidden rounded-lg shadow-lg ring-1 ring-foreground/10 md:mx-0 md:w-40 lg:w-48">
              <Image
                src="/certificates/previews/bcit-diploma.webp"
                alt="BCIT diploma awarded to Parham Abdolmohammadi"
                fill
                sizes="192px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0 md:flex-1">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-brand uppercase">
                <BookmarkIcon width="14" height="14" aria-hidden />
                Education
              </p>
              <h2
                id="education"
                className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {education.credential}
              </h2>
              <p className="mt-1 text-lg font-medium text-foreground/90">
                {education.option}
              </p>
              <p className="mt-1 text-foreground/70">
                {education.school} · {education.location}
              </p>
            </div>

            <dl className="flex shrink-0 flex-wrap gap-3 md:flex-col md:items-stretch">
              <div className="flex items-center gap-2 rounded-xl bg-linear-to-r from-logo-from to-logo-to px-4 py-2.5 font-semibold text-brand-foreground">
                <StarFilledIcon width="14" height="14" aria-hidden />
                <dt className="sr-only">Honours</dt>
                <dd>{education.honours}</dd>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-foreground/20 px-4 py-2.5 font-medium">
                <CalendarIcon width="14" height="14" aria-hidden />
                <dt>Graduated</dt>
                <dd>
                  <time dateTime={education.date}>
                    {formatDate(education.date)}
                  </time>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Featured: AWS professional certification */}
        <section
          aria-labelledby="aws-cert"
          className="relative mt-6 overflow-hidden rounded-3xl bg-linear-to-r from-logo-from to-logo-to p-px shadow-[0_0_40px_-12px] shadow-logo-to/50"
        >
          <div className="flex flex-col gap-6 rounded-[calc(1.5rem-1px)] bg-background/95 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            {/* Certificate picture (opens the PDF) */}
            <a
              href={`/certificates/${aws.file}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the AWS certificate"
              className="group relative aspect-720/556 w-full shrink-0 overflow-hidden rounded-xl ring-1 ring-foreground/10 md:w-56 lg:w-64"
            >
              <Image
                src={previewOf(aws.file)}
                alt=""
                fill
                sizes="(min-width: 1024px) 256px, (min-width: 768px) 224px, 90vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </a>
            <div className="min-w-0 md:flex-1">
              <p className="flex items-center gap-2 text-xs font-semibold tracking-widest text-brand uppercase">
                <CheckCircledIcon width="14" height="14" aria-hidden />
                Professional certification · {aws.level}
              </p>
              <h2
                id="aws-cert"
                className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {aws.title}
              </h2>
              <p className="mt-1 text-foreground/70">{aws.issuer}</p>

              <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                <div>
                  <dt className="text-xs tracking-wider text-foreground/50 uppercase">
                    Issued
                  </dt>
                  <dd className="mt-0.5 font-medium">
                    <time dateTime={aws.date}>{formatDate(aws.date)}</time>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs tracking-wider text-foreground/50 uppercase">
                    Valid until
                  </dt>
                  <dd className="mt-0.5 font-medium">
                    <time dateTime={aws.expires}>
                      {formatDate(aws.expires)}
                    </time>
                  </dd>
                </div>
                <div className="min-w-0">
                  <dt className="text-xs tracking-wider text-foreground/50 uppercase">
                    Validation code
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs break-all text-foreground/80 sm:text-sm">
                    {aws.validationCode}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
              <a
                href={`/certificates/${aws.file}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-logo-from to-logo-to px-5 py-2.5 font-semibold text-brand-foreground transition-opacity hover:opacity-90"
              >
                View certificate
                <ExternalLinkIcon width="14" height="14" aria-hidden />
              </a>
              <a
                href={aws.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-foreground/20 px-5 py-2.5 font-medium transition-colors hover:border-brand/50 hover:bg-brand/5"
              >
                Verify on AWS
                <ExternalLinkIcon width="14" height="14" aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* One section per area */}
        <div className="mt-16 flex flex-col gap-14">
          {certificateGroups.map((group) => (
            <section key={group.title} aria-labelledby={slug(group.title)}>
              <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-foreground/10 pb-3">
                <div>
                  <h2
                    id={slug(group.title)}
                    className="scroll-mt-24 text-xl font-semibold"
                  >
                    {group.title}
                  </h2>
                  <p className="mt-1 text-sm text-foreground/60">
                    {group.description}
                  </p>
                </div>
                <p className="text-sm text-foreground/50">
                  {group.certificates.length}{" "}
                  {group.certificates.length === 1
                    ? "certificate"
                    : "certificates"}
                </p>
              </div>

              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.certificates.map((cert) => (
                  <li key={cert.file}>
                    <a
                      href={`/certificates/${cert.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full flex-col rounded-2xl border border-foreground/10 bg-surface/50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-brand/5"
                    >
                      {/* Certificate picture, zooms in slightly on hover */}
                      <div className="relative aspect-720/565 overflow-hidden rounded-xl bg-white/5 ring-1 ring-foreground/10">
                        <Image
                          src={previewOf(cert.file)}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {latestFiles.has(cert.file) && (
                          <span className="absolute top-2 right-2 rounded-full bg-linear-to-r from-logo-from to-logo-to px-2.5 py-0.5 text-xs font-semibold text-brand-foreground shadow-md">
                            Latest
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 leading-snug font-semibold">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-foreground/60">
                        {cert.issuer}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-5 text-sm">
                        <span className="flex items-center gap-1.5 text-foreground/60">
                          <CalendarIcon width="14" height="14" aria-hidden />
                          <time dateTime={cert.date}>
                            {formatDate(cert.date)}
                          </time>
                        </span>
                        <span className="flex items-center gap-1.5 font-medium text-brand">
                          View certificate
                          <ExternalLinkIcon
                            width="14"
                            height="14"
                            aria-hidden
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
};

export default CertificationsPage;
