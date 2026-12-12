type Job = {
  role: string;
  company: string;
  location?: string;
  dates: string;
  /** Still working here: shows a "Current" badge. */
  current?: boolean;
  points: string[];
};

// Newest first. Edit this list to update the section.
const jobs: Job[] = [
  {
    role: "Stock Unloader",
    company: "Walmart",
    dates: "Feb 2026 – Present",
    current: true,
    points: [
      "Unload and sort incoming merchandise, then move it for stocking and replenishment.",
      "Check incoming freight against shipping paperwork and report damaged or missing items.",
      "Sort products by department so the stocking team can fill shelves quickly.",
      "Move freight safely with carts and pallet jacks, following proper lifting techniques.",
      "Help clear each truck on schedule so the store stays stocked for customers.",
      "Work with the team to keep the unloading area safe and organized.",
    ],
  },
  {
    role: "Sales Representative",
    company: "TELUS",
    location: "Surrey, Canada",
    dates: "June 2025 – Jan 2026",
    points: [
      "Engaged with customers to identify needs and recommend tailored TELUS products and service packages, consistently meeting and exceeding monthly sales targets.",
      "Delivered persuasive product demonstrations and presentations, enhancing customer understanding and driving subscription growth.",
      "Built strong relationships with clients through exceptional customer service, resulting in improved customer satisfaction and repeat business.",
      "Collaborated with team members to strategize on lead generation, territory coverage, and promotional campaigns, contributing to overall branch success.",
    ],
  },
  {
    role: "Marketing Assistant",
    company: "Sabour Immigration",
    location: "Coquitlam, Canada",
    dates: "Sept 2023 – Dec 2024",
    points: [
      "Filmed and edited promotional Instagram videos and interviews with the immigration consultant.",
      "Created visual and written content for social media and website updates.",
      "Managed scheduling for client appointments and interviews.",
      "Supported marketing efforts during company events and public campaigns.",
    ],
  },
  {
    role: "Auditor / Warehouse Assistant",
    company: "Merlin Plastics",
    location: "New Westminster, Canada",
    dates: "Jan 2022 – Dec 2022",
    points: [
      "Unloaded and loaded trailers, matched receiving slips with actual shipments.",
      "Performed routine material flow checks and documented product location in silos.",
      "Helped maintain inventory accuracy by logging materials in/out.",
      "Maintained a clean and safe working environment by following SOPs.",
      "Communicated effectively with team members to meet daily shipment targets.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-24 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium tracking-widest text-brand uppercase">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Where I&apos;ve worked
          </h2>
        </div>

        {/* Timeline: a line down the left, a dot for each job */}
        <ol className="relative mt-10 border-l border-foreground/15 sm:ml-2">
          {jobs.map((job) => (
            <li
              key={`${job.company}-${job.role}`}
              className="relative pb-8 pl-6 last:pb-0 sm:pl-8"
            >
              {/* Dot on the line (glows for current jobs) */}
              <span
                aria-hidden
                className={`absolute top-6 -left-[7px] h-3 w-3 rounded-full border-2 border-background ${
                  job.current
                    ? "bg-brand shadow-[0_0_12px] shadow-brand/60"
                    : "bg-foreground/40"
                }`}
              />

              <article className="rounded-2xl bg-surface/60 p-5 shadow-lg shadow-black/30 transition-[background-color,box-shadow] hover:bg-surface hover:shadow-xl hover:shadow-brand/15 sm:p-6">
                {/* Role, company, dates */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-lg font-semibold">{job.role}</h3>
                    <p className="text-brand">
                      {job.company}
                      {job.location && (
                        <span className="text-foreground/50">
                          {" "}
                          · {job.location}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 text-sm text-foreground/60">
                    {job.current && (
                      <span className="rounded-full bg-brand/15 px-2 py-0.5 text-xs font-medium text-brand">
                        Current
                      </span>
                    )}
                    {job.dates}
                  </div>
                </div>

                {/* What I did */}
                <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground/75 marker:text-brand/70">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
