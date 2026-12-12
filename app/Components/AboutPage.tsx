import Image from "next/image";
import aboutPhoto from "../../public/about-me.png";

// Short facts shown next to the bio.
const facts = [
  {
    label: "Education",
    value:
      "BCIT Computer Systems Technology, AI & ML Option (with Distinction)",
  },
  { label: "Certification", value: "AWS Certified Cloud Practitioner" },
  {
    label: "Focus",
    value: "Backend APIs, full-stack web apps, machine learning",
  },
];

const AboutPage = () => {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
        {/* Circular photo of the face, neck and shoulders: 256px on phones,
            288px on tablets, 320px on desktop. The file is only 280px wide,
            so a larger photo file would make the bigger sizes sharper. */}
        <div className="relative mx-auto size-64 sm:size-72 lg:size-80">
          {/* Cyan glow behind the photo */}
          <div
            aria-hidden
            className="absolute -inset-4 -z-10 rounded-full bg-brand/20 blur-2xl"
          />
          <div className="size-full overflow-hidden rounded-full shadow-[0_0_40px_-8px] shadow-brand/50">
            <Image
              src={aboutPhoto}
              alt="Parham Abdolmohammadi"
              sizes="320px"
              placeholder="blur"
              // Fill the circle and keep the top of the photo (head and
              // shoulders); the crossed arms below are cropped off.
              className="size-full object-cover object-top"
            />
          </div>
        </div>

        {/* Text */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium tracking-widest text-brand uppercase">
            About me
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            A developer who likes building things that work
          </h2>

          <div className="mt-6 space-y-4 leading-relaxed text-foreground/75">
            <p>
              I&apos;m Parham, a software developer and graduate of BCIT&apos;s
              Computer Systems Technology program. I build backend APIs and
              full-stack web applications, mostly with Python, TypeScript, and
              PostgreSQL, and I&apos;m growing my skills in machine learning and
              cloud deployment.
            </p>
            <p>
              Before and alongside tech, I&apos;ve worked in sales, marketing,
              and warehouse roles. Those jobs taught me how to listen to what
              people need, communicate clearly, and work well with a team under
              real deadlines, and I bring that into every project I build.
            </p>
          </div>

          {/* Quick facts */}
          <dl className="mt-8 grid gap-3 text-left sm:grid-cols-3">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-xl bg-surface/60 p-4 shadow-lg shadow-black/30"
              >
                <dt className="text-xs font-medium tracking-wider text-foreground/50 uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
