// Your certificates. Each `file` is a PDF in public/certificates/.
// To add one: drop the PDF in that folder and add a line to a group below.
// Dates are YYYY-MM-DD, or YYYY-MM when only the month is known.

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  file: string;
  isSensitive?: boolean; // only shown to visitors with the secret link
};

export type CertificateGroup = {
  title: string;
  description: string;
  certificates: Certificate[];
};

const mosh = "Code with Mosh";

export const certificateGroups: CertificateGroup[] = [
  {
    title: "Full-stack web development",
    description: "Building modern web apps with Next.js, React, and Node.js.",
    certificates: [
      {
        title: "Next.js Projects: Build an Issue Tracker",
        issuer: mosh,
        date: "2026-12-04",
        file: "nextjs-issue-tracker.pdf",
      },
      {
        title: "Mastering Next.js 13 with TypeScript",
        issuer: mosh,
        date: "2025-08-08",
        file: "mastering-nextjs-13-typescript.pdf",
      },
      {
        title: "React 18: Intermediate Topics",
        issuer: mosh,
        date: "2024-06-29",
        file: "react-18-intermediate-topics.pdf",
      },
      {
        title: "React 18 for Beginners",
        issuer: mosh,
        date: "2024-06-18",
        file: "react-18-for-beginners.pdf",
      },
      {
        title: "The Complete Node.js Course",
        issuer: mosh,
        date: "2023-09-07",
        file: "complete-nodejs-course.pdf",
      },
    ],
  },
  {
    title: "AI development",
    description: "Building AI-powered apps and working with AI coding tools.",
    certificates: [
      {
        title: "Build AI-Powered Apps",
        issuer: mosh,
        date: "2026-11",
        file: "build-ai-powered-apps.pdf",
      },
      {
        title: "Claude Code for Professional Developers",
        issuer: mosh,
        date: "2026-10-08",
        file: "claude-code-for-professional-developers.pdf",
      },
    ],
  },
  {
    title: "Software design",
    description: "The complete three-part series on classic design patterns.",
    certificates: [
      {
        title: "The Ultimate Design Patterns: Part 3",
        issuer: mosh,
        date: "2026-10",
        file: "design-patterns-part-3.pdf",
      },
      {
        title: "The Ultimate Design Patterns: Part 2",
        issuer: mosh,
        date: "2026-10",
        file: "design-patterns-part-2.pdf",
      },
      {
        title: "The Ultimate Design Patterns: Part 1",
        issuer: mosh,
        date: "2026-09",
        file: "design-patterns-part-1.pdf",
      },
    ],
  },
  {
    title: "Programming languages",
    description: "Python, Java, JavaScript, and C++, from basics to advanced.",
    certificates: [
      {
        title: "Ultimate C++ Part 2: Intermediate",
        issuer: mosh,
        date: "2025-03-07",
        file: "cpp-part-2-intermediate.pdf",
      },
      {
        title: "Ultimate C++ Part 1: Fundamentals",
        issuer: mosh,
        date: "2025-03-04",
        file: "cpp-part-1-fundamentals.pdf",
      },
      {
        title: "Complete Python Mastery",
        issuer: mosh,
        date: "2023-11-19",
        file: "complete-python-mastery.pdf",
      },
      {
        title: "Ultimate Java Part 3: Advanced Topics",
        issuer: mosh,
        date: "2023-10-28",
        file: "java-part-3-advanced-topics.pdf",
      },
      {
        title: "Ultimate Java Part 2: Object-oriented Programming",
        issuer: mosh,
        date: "2023-10-01",
        file: "java-part-2-oop.pdf",
      },
      {
        title: "Ultimate Java Part 1: Fundamentals",
        issuer: mosh,
        date: "2023-09-21",
        file: "java-part-1-fundamentals.pdf",
      },
      {
        title: "Ultimate JavaScript Part 2: Advanced Topics",
        issuer: mosh,
        date: "2023-06-19",
        file: "javascript-part-2-advanced-topics.pdf",
      },
      {
        title: "Ultimate JavaScript Part 1: Fundamentals",
        issuer: mosh,
        date: "2023-06-03",
        file: "javascript-part-1-fundamentals.pdf",
      },
    ],
  },
  {
    title: "Data structures & algorithms",
    description: "The complete three-part series on core CS fundamentals.",
    certificates: [
      {
        title: "The Ultimate Data Structures & Algorithms: Part 3",
        issuer: mosh,
        date: "2023-12-20",
        file: "data-structures-algorithms-part-3.pdf",
      },
      {
        title: "The Ultimate Data Structures & Algorithms: Part 2",
        issuer: mosh,
        date: "2023-12-14",
        file: "data-structures-algorithms-part-2.pdf",
      },
      {
        title: "The Ultimate Data Structures & Algorithms: Part 1",
        issuer: mosh,
        date: "2023-12-02",
        file: "data-structures-algorithms-part-1.pdf",
      },
    ],
  },
  {
    title: "Databases & tools",
    description: "SQL for working with data, and Git for working with a team.",
    certificates: [
      {
        title: "Complete SQL Mastery",
        issuer: mosh,
        date: "2023-07-26",
        file: "complete-sql-mastery.pdf",
      },
      {
        title: "The Ultimate Git Course",
        issuer: mosh,
        date: "2023-07-08",
        file: "ultimate-git-course.pdf",
      },
    ],
  },
  {
    title: "HTML & CSS",
    description: "The complete three-part HTML5 & CSS3 series.",
    certificates: [
      {
        title: "The Ultimate HTML5 & CSS3 Series: Part 3",
        issuer: mosh,
        date: "2023-05-01",
        file: "html-css-part-3.pdf",
      },
      {
        title: "The Ultimate HTML5 & CSS3 Series: Part 2",
        issuer: mosh,
        date: "2023-04-18",
        file: "html-css-part-2.pdf",
      },
      {
        title: "The Ultimate HTML5 & CSS3 Series: Part 1",
        issuer: mosh,
        date: "2023-04-15",
        file: "html-css-part-1.pdf",
      },
    ],
  },
];

// Education, shown first at the top of the page. Details from the diploma.
export const education = {
  credential: "Diploma in Computer Systems Technology",
  option: "Artificial Intelligence and Machine Learning Option",
  honours: "With Distinction",
  school: "British Columbia Institute of Technology (BCIT)",
  location: "Burnaby, BC",
  date: "2025-12",
};

// Professional certification, shown in its own highlighted card at the top.
// The validation code is printed on the certificate so employers can check
// it at the AWS verification page.
export const featuredCertificate: Certificate & {
  level: string;
  expires: string;
  verifyUrl: string;
  validationCode: string;
} = {
  title: "AWS Certified Cloud Practitioner",
  issuer: "Amazon Web Services",
  level: "Foundational",
  date: "2024-08-24",
  expires: "2027-08-24",
  file: "aws-certified-cloud-practitioner.pdf",
  verifyUrl: "https://aws.amazon.com/verification",
  validationCode: "84d649d12a364277acc5a8dd74b5552e",
};

export const allCertificates: Certificate[] = [
  featuredCertificate,
  ...certificateGroups.flatMap((group) => group.certificates),
];

// "2026-12-04" or "2026-12" -> "Dec 2026". UTC so the month never shifts
// by time zone.
export const formatDate = (date: string) =>
  new Date(
    `${date.length === 7 ? `${date}-01` : date}T00:00:00Z`,
  ).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

// Preview picture of each certificate, made from its PDF:
// public/certificates/previews/<same name>.webp
export const previewOf = (file: string) =>
  `/certificates/previews/${file.replace(/\.pdf$/, ".webp")}`;

// Newest first, for the "Latest" badge and the stats.
export const newestFirst = [...allCertificates].sort((a, b) =>
  b.date.localeCompare(a.date),
);
export const latestFiles = new Set(newestFirst.slice(0, 2).map((c) => c.file));
