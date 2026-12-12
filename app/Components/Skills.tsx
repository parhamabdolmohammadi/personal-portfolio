import { ChevronDownIcon } from "@radix-ui/react-icons";

import Stars from "./Stars";
import { skillGroups } from "./skillsData";

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium tracking-widest text-brand uppercase">
            Skills
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            What I work with
          </h2>
          <p className="mt-4 max-w-2xl text-foreground/70 max-md:mx-auto">
            Languages, frameworks, and tools I&apos;ve used to build and ship
            projects, from APIs and web apps to machine learning models.
          </p>
        </div>

        {/* Skill groups: each card opens to show its skills.
            items-start keeps the other cards in a row compact when one opens. */}
        <div className="mt-6 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group) => (
            <details
              key={group.title}
              className={`skill-card group @container rounded-2xl bg-surface/60 shadow-lg shadow-black/30 transition-[background-color,box-shadow] hover:bg-surface hover:shadow-xl hover:shadow-brand/15 open:bg-surface open:shadow-brand/15 ${
                group.span ?? ""
              }`}
            >
              {/* Always visible: title, overall rating, open/close arrow */}
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-semibold text-brand">
                    {group.title}
                  </span>
                  <span className="text-xs text-foreground/50">
                    {group.rated.length} skills
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <Stars count={group.stars} className="text-base" />
                  <ChevronDownIcon
                    aria-hidden
                    width="18"
                    height="18"
                    className="text-foreground/50 transition-transform duration-300 group-open:rotate-180"
                  />
                </span>
              </summary>

              {/* Shown when open: name then stars. Two columns when the card
                  is at least 20rem wide, one column on narrow phones. */}
              <ul
                className={`grid grid-cols-1 gap-x-4 gap-y-2 px-5 pb-5 ${
                  group.ratedColumns ?? "@xs:grid-cols-2"
                }`}
              >
                {group.rated.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between gap-2 text-sm text-foreground/80"
                  >
                    <span className="whitespace-nowrap">{skill.name}</span>
                    <Stars count={skill.stars} />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
