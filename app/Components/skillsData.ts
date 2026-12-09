// All skills and their star ratings (out of 5), used by the Skills
// section and the hero. Mark a skill `top: true` to show it in the hero.

export type RatedSkill = {
  name: string;
  stars: number;
  /** Also show this skill in the hero's "Top skills" row. */
  top?: boolean;
};

export type SkillGroup = {
  title: string;
  /** Overall rating for the whole section, shown on the collapsed card. */
  stars: number;
  /** Extra grid classes to make the card wider. */
  span?: string;
  /** Skills with their star ratings, shown when the section is opened. */
  rated: RatedSkill[];
  /** Columns for the list, by card width (default: 2 from 20rem). */
  ratedColumns?: string;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    stars: 4,
    rated: [
      { name: "SQL", stars: 4, top: true },
      { name: "Python", stars: 4, top: true },
      { name: "JavaScript", stars: 3 },
      { name: "TypeScript", stars: 3 },
      { name: "Java", stars: 3 },
      { name: "C", stars: 3 },
      { name: "C++", stars: 2 },
      { name: "Kotlin", stars: 2 },
      { name: "R", stars: 2 },
    ],
  },
  {
    title: "Frontend",
    stars: 4.5,
    rated: [
      { name: "CSS Grid", stars: 5 },
      { name: "Flexbox", stars: 5 },
      { name: "Responsive UI", stars: 5 },
      { name: "React", stars: 4, top: true },
      { name: "Next.js", stars: 4, top: true },
      { name: "HTML", stars: 4 },
      { name: "CSS", stars: 4 },
      { name: "Bootstrap", stars: 3 },
      { name: "DOM", stars: 3 },
      { name: "Tailwind CSS", stars: 2 },
      { name: "EJS", stars: 2 },
    ],
  },
  {
    title: "Backend & APIs",
    stars: 4,
    rated: [
      { name: "REST APIs", stars: 4, top: true },
      { name: "Microservices", stars: 4, top: true },
      { name: "Node.js", stars: 3.5, top: true },
      { name: "Express.js", stars: 3 },
      { name: "API Gateway", stars: 3 },
      { name: "Zod", stars: 3 },
      { name: "FastAPI", stars: 2 },
      { name: "Flask", stars: 2 },
    ],
  },
  {
    title: "React & data tools",
    stars: 4,
    rated: [
      // "React" is left off this one so it fits next to its stars;
      // the card's title already says React.
      { name: "Hooks & Props", stars: 4 },
      { name: "React Router", stars: 4 },
      { name: "Zustand", stars: 4 },
      { name: "React Query", stars: 4 },
      { name: "Recharts", stars: 3 },
    ],
  },
  {
    title: "Databases & ORM",
    stars: 4,
    rated: [
      { name: "PostgreSQL", stars: 4, top: true },
      { name: "MongoDB", stars: 4 },
      { name: "Firebase", stars: 3 },
      { name: "Neon", stars: 3 },
      { name: "Prisma", stars: 3 },
    ],
  },
  {
    title: "Async Python",
    stars: 2.5,
    rated: [
      { name: "asyncio", stars: 3 },
      { name: "aiohttp", stars: 3 },
    ],
  },
  {
    title: "AI, ML & data",
    stars: 2.5,
    // Long list: full width on tablets, two of three columns on desktop,
    // and up to three columns of ratings inside the card.
    span: "md:col-span-2",
    ratedColumns: "@md:grid-cols-2 @2xl:grid-cols-3",
    rated: [
      { name: "Model training", stars: 4 },
      { name: "Machine learning", stars: 3 },
      { name: "scikit-learn", stars: 3 },
      { name: "OCR", stars: 3 },
      { name: "Classification", stars: 3 },
      { name: "Regression", stars: 3 },
      { name: "Data analysis", stars: 3 },
      { name: "Neural networks", stars: 2 },
      { name: "Keras", stars: 2 },
      { name: "LightGBM", stars: 2 },
      { name: "XGBoost", stars: 2 },
      { name: "Logistic regression", stars: 2 },
      { name: "Image processing", stars: 2 },
      { name: "LLM integration", stars: 2 },
      { name: "Ranking", stars: 2 },
      { name: "Computer vision", stars: 1 },
      { name: "YOLO", stars: 1 },
      { name: "Embeddings", stars: 1 },
      { name: "Recommendation systems", stars: 1 },
    ],
  },
  {
    title: "Cloud & deployment",
    stars: 3,
    // Full width on tablets so it doesn't sit alone next to an empty gap.
    span: "md:col-span-2 xl:col-span-1",
    ratedColumns: "@xs:grid-cols-2 @2xl:grid-cols-4",
    rated: [
      { name: "Vercel", stars: 4 },
      { name: "Render", stars: 4 },
      { name: "Docker", stars: 3 },
      { name: "Railway", stars: 3 },
      { name: "AWS", stars: 2 },
      { name: "S3", stars: 2 },
      { name: "ECR", stars: 2 },
      { name: "Fargate", stars: 2 },
    ],
  },
  {
    title: "Software engineering",
    stars: 4,
    span: "md:col-span-2 xl:col-span-3",
    ratedColumns: "@md:grid-cols-2 @2xl:grid-cols-3 @5xl:grid-cols-4",
    rated: [
      { name: "Object-oriented programming", stars: 4.5 },
      { name: "Data structures", stars: 4 },
      { name: "Design patterns", stars: 4 },
      { name: "Debugging", stars: 4 },
      { name: "Git", stars: 4 },
      { name: "GitHub", stars: 4 },
      { name: "Git Flow", stars: 4 },
      { name: "Agile / Scrum", stars: 4 },
      { name: "Unit testing", stars: 3 },
      { name: "Figma", stars: 3 },
      { name: "SEO", stars: 3 },
    ],
  },
];

/** Skills marked `top`, strongest first, for the hero. */
export const topSkills: RatedSkill[] = skillGroups
  .flatMap((group) => group.rated)
  .filter((skill) => skill.top)
  .sort((a, b) => b.stars - a.stars);
