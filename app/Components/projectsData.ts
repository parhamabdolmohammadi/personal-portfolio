// Projects shown on /Projects, taken from the READMEs on GitHub
// (github.com/parhamabdolmohammadi). Newest first.

export type ProjectKind = "Personal" | "Team" | "Course";

export type Project = {
  slug: string;
  title: string;
  tagline: string; // one line, shown on the card
  summary: string; // a short paragraph, shown in the pop-up
  year: string;
  kind: ProjectKind;
  team?: string; // who it was built with, for team projects
  category: string; // "Full-stack web app", "Android app", ...
  tags: string[]; // the main technologies, shown on the card
  features: string[];
  featuresTitle?: string; // heading for the features list; "What it does" by default
  contributions?: string[]; // "My contributions", for team projects
  // Optional step-by-step walkthrough, shown in the pop-up as numbered steps
  steps?: { title: string; steps: { title: string; text: string }[] };
  stack: { area: string; items: string[] }[];
  repo?: string; // left out for private repositories
  live?: string;
  image?: string; // screenshot of the live site, in public/projects/
  demo?: { video: string; poster: string }; // demo recording, in public/demo/
  featured?: boolean;
  isSensitive?: boolean; // only shown to visitors with the secret link
};

const gh = (repo: string) => `https://github.com/parhamabdolmohammadi/${repo}`;

export const projects: Project[] = [
  {
    slug: "helpdesk",
    title: "AI Help Desk",
    tagline:
      "Support tickets from email, classified and answered by AI when it's confident.",
    summary:
      "An AI-powered support ticket system. Inbound emails become tickets automatically; AI classifies each one, answers the ones it can resolve from a knowledge base, and leaves the rest for a human agent. A dashboard shows how much work the AI takes off the team.",
    year: "2026",
    kind: "Personal",
    category: "Full-stack web app · AI",
    tags: ["React", "TypeScript", "Express", "PostgreSQL", "OpenAI"],
    features: [
      "A webhook turns inbound emails into tickets, and replies join the existing conversation",
      "AI sorts every ticket into General, Technical or Refund in a background job, so the webhook stays fast",
      "AI resolves tickets it's confident about from a knowledge base, and leaves refunds, disputes and security issues to people",
      "Agents can polish a reply's tone with AI, or summarize a whole thread",
      "Dashboard with open tickets, the share resolved by AI, average resolution time and a 30-day chart",
      "Role-based access for admins and agents, with self-service sign-up",
      "Playwright end-to-end tests and Vitest component tests; deployed with Docker on Railway",
    ],
    stack: [
      {
        area: "Frontend",
        items: [
          "React",
          "TypeScript",
          "Vite",
          "Tailwind CSS",
          "shadcn/ui",
          "TanStack Query",
          "React Hook Form",
          "Zod",
          "Recharts",
        ],
      },
      {
        area: "Backend",
        items: ["Express", "Bun", "Prisma", "PostgreSQL", "pg-boss"],
      },
      { area: "AI & auth", items: ["Vercel AI SDK", "OpenAI", "Better Auth"] },
      {
        area: "Testing & deploy",
        items: ["Playwright", "Vitest", "Docker", "Railway"],
      },
    ],
    repo: gh("HelpDesk"),
    // Railway says "Application not found" right now; uncomment when it's back up.
    // live: "https://helpdesk-production-15cc.up.railway.app/",
    featured: true,
  },
  {
    slug: "issue-tracker",
    title: "Issue Tracker",
    tagline:
      "Create, assign and track issues, with a dashboard and Google sign-in.",
    summary:
      "A full-stack issue tracker. Create, edit and assign issues, filter and sort them, and follow progress on a dashboard with a summary and a chart. Built while following Code with Mosh's Next.js course, and deployed on Vercel with a TiDB Cloud database.",
    year: "2026",
    kind: "Course",
    category: "Full-stack web app",
    tags: ["Next.js 16", "TypeScript", "Prisma", "MySQL", "Auth.js"],
    features: [
      "Dashboard with issue counts by status, a bar chart and the latest issues",
      "Issue list with status filter, column sorting and pagination",
      "Markdown editor for issues, validated on the client and the server with Zod",
      "Assign issues to users, or delete them with a confirmation dialog",
      "Google sign-in; creating, editing and deleting need a signed-in user",
      "Loading skeletons, toast messages and SEO metadata on every page",
    ],
    stack: [
      { area: "Framework", items: ["Next.js 16", "React 19", "TypeScript"] },
      {
        area: "Data",
        items: ["Prisma 7", "MySQL", "TiDB Cloud", "TanStack Query", "Axios"],
      },
      {
        area: "UI",
        items: [
          "Radix UI Themes",
          "Tailwind CSS",
          "Recharts",
          "React Markdown",
        ],
      },
      { area: "Auth & deploy", items: ["Auth.js", "Google OAuth", "Vercel"] },
    ],
    repo: gh("issue-tracker"),
    image: "/projects/issue-tracker.webp",
    live: "https://issue-tracker-mldr.vercel.app/",
  },
  {
    slug: "finance-tracker",
    title: "Finance Tracker",
    tagline: "Track income and expenses, with spending charts by category.",
    summary:
      "A clean, fast personal finance tracker for income and expenses. It runs entirely in the browser, with no backend, so it starts with just npm install.",
    year: "2026",
    kind: "Personal",
    category: "Web app",
    tags: ["React 19", "Vite", "Recharts"],
    features: [
      "Running balance of income against expenses, updated as you type",
      "Add transactions with validation and clear error messages",
      "Bar chart of spending per category, and a pie chart of the split",
      "Filter the list by type and category, and delete transactions",
      "Seven color-coded categories for quick scanning",
    ],
    stack: [
      {
        area: "Frontend",
        items: ["React 19", "JavaScript", "Vite", "Recharts", "Plain CSS"],
      },
    ],
    repo: gh("expense-tracker"),
  },
  {
    slug: "game-discovery",
    title: "Video Game Discovery",
    tagline:
      "Browse, search, filter and sort thousands of games from the RAWG API.",
    summary:
      "A responsive app for discovering video games. Search, filter by genre and platform, sort, and open any game for details. Game data comes from the RAWG Video Games Database API.",
    year: "2026",
    kind: "Course",
    category: "Web app",
    tags: ["React", "TypeScript", "Chakra UI", "React Query", "Zustand"],
    features: [
      "Search by title, and filter by genre and platform",
      "Sort by relevance, popularity, rating, release date and more",
      "Infinite scrolling through results",
      "Game detail pages with client-side routing",
      "Light and dark mode, and loading skeletons",
      "Caching with React Query and shared state with Zustand",
    ],
    stack: [
      {
        area: "Frontend",
        items: [
          "React",
          "TypeScript",
          "Vite",
          "Chakra UI",
          "React Router",
          "Framer Motion",
        ],
      },
      {
        area: "Data & state",
        items: ["TanStack React Query", "Zustand", "Axios", "RAWG API"],
      },
    ],
    repo: gh("Video-Game-Discovery-App"),
    image: "/projects/game-discovery.webp",
    live: "https://video-game-discovery-app-k71z.vercel.app/",
  },
  {
    slug: "career-pathways",
    isSensitive: true,
    title: "Career Pathway Dashboard",
    tagline:
      "Matches jobs, skills and education paths to a user's career goal, shown as dashboard widgets.",
    summary:
      "Our team of five built the career and education features for GigsUp's existing dashboard as part of BCIT's Industry Sponsored Student Project (ISSP). The dashboard helps users see how their résumé skills align with a target career, find live job postings ranked by skill match, and explore education options from high school through PhD. It also displays an AI-generated timeline of steps toward their career goal.",
    year: "2025",
    kind: "Team",
    team: "BCIT ISSP for GigsUp",
    demo: {
      video: "/demo/gigsup-demo.mp4",
      poster: "/demo/gigsup-demo-poster.webp",
    },
    category: "Full-stack web app · Data",
    tags: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "Groq"],
    steps: {
      title: "How it works",
      steps: [
        {
          title: "Start with a career goal, city, and résumé",
          text: "The dashboard uses the user's saved career goal and city to search for jobs, and their uploaded résumé to assess skill matches and identify their current education level.",
        },
        {
          title: "Extract skills from résumés and job postings",
          text: "A shared extraction service processes both sources so their skills can be compared consistently. It reads skills sections and uses patterns built from O*NET data to identify abilities, soft skills, and technology skills, with a confidence score for each detection.",
        },
        {
          title: "Assess the user's fit for their target career",
          text: "The Skill Searcher takes a career title and searches a LinkedIn job postings dataset with two fields: job title and associated skills. It finds the 10 entries with the closest titles and combines the skills from those entries into a list for the target career. A matching algorithm compares that list with the skills extracted from the user's résumé and returns a career skill match percentage. The dashboard also shows which skills the user has, is developing, or lacks.",
        },
        {
          title: "Rank individual job postings",
          text: "The job board fetches live postings through JSearch using the user's target career and city. A second matching algorithm compares the skills extracted from each posting with the skills extracted from the résumé. It calculates a skill match percentage for each posting, sorts the results from highest to lowest, and displays the percentage and matched skills on each job card.",
        },
        {
          title: "Recommend education options",
          text: "The app maps the target occupation to relevant fields of study using Statistics Canada's CIP–NOC crosswalk. It suggests BC high school course areas and uses Canadian open data to identify institutions and programs at the diploma, bachelor's, master's, and PhD levels. The education timeline uses the highest level found in the résumé to show suggestions for the user's current and next levels.",
        },
        {
          title: "Generate a career pathway",
          text: "When a career is requested for the first time, Llama 3.3 on Groq generates a sequence of steps toward it. The dashboard displays those steps as a timeline and saves the pathway for future requests.",
        },
      ],
    },
    contributions: [
      "Built the Skill Searcher. I implemented the career-title search that finds the 10 closest entries in the LinkedIn dataset and gathers their skills into a list for the target career.",
      "Built the career skill matching algorithm. I compared the target career's skills with the skills extracted from the user's résumé and calculated an overall match percentage.",
      "Built postsecondary program recommendations. I collected education data and used it to recommend relevant institutions and programs for a target career across diploma, bachelor's, master's, and PhD levels.",
      "Evaluated and selected the job search API. I researched options for retrieving relevant job postings from multiple sources while keeping API costs low and selected JSearch.",
      "Built the job posting matching and ranking algorithm. I adapted the career matching approach to score individual live postings against the user's résumé, display each match percentage, and rank postings from highest to lowest.",
    ],
    featuresTitle: "Implementation details",
    features: [
      "The job board supports automatic searches from the saved career and city, manual searches, and loading and error states.",
      "Technology skill detection recognizes multi-word skills and vendor names such as Microsoft Word.",
      "The team split the 36 GB CIP–NOC crosswalk into 441 smaller files and used fuzzy matching to group 56 BC high school course subcategories into 13 course areas.",
      "The dashboard loads education suggestions for the user's current and next levels in parallel. Next.js API routes call the Python FastAPI endpoints running in Docker.",
    ],
    stack: [
      {
        area: "Frontend",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        area: "Backend",
        items: ["Python", "FastAPI", "PostgreSQL", "Neon", "Docker"],
      },
      {
        area: "Data and matching",
        items: [
          "JSearch API",
          "O*NET",
          "CIP–NOC crosswalk",
          "BC course registry",
          "LinkedIn jobs dataset",
          "RapidFuzz",
          "regex",
        ],
      },
      { area: "AI", items: ["Groq", "Llama 3.3"] },
    ],
  },
  {
    slug: "ai-dating-app",
    isSensitive: true,
    title: "AI Dating App",
    tagline:
      "A dating app that uses a neural network to rank potential matches, then adjusts the order based on each user's dating preferences and the traits they care about most.",
    summary:
      "A BCIT Industry Sponsored Student Project (ISSP) for Conscious Connection. The app is built with Next.js and PostgreSQL, and a separate Flask service runs the Keras neural network that predicts how compatible two users are. Our term's main deliverable was taking the model to production on AWS: we packaged it with Docker, ran it on ECS Fargate, and automated retraining so it keeps learning from new swipes.",
    year: "2025",
    kind: "Team",
    team: "BCIT ISSP for Conscious Connection",
    image: "/projects/ai-dating-app.webp", // illustration, not a screenshot
    category: "Full-stack web app · Machine learning",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Flask", "Keras", "AWS"],
    steps: {
      title: "How matching works",
      steps: [
        {
          title: "Sign in and complete a profile",
          text: "Users enter their own traits, describe what they're looking for in a partner, and specify their deal-breakers. They also indicate which traits matter most to them.",
        },
        {
          title: "Train the matching model",
          text: "Profile trait data is used to train an artificial neural network (ANN). The model is served through a separate Flask API.",
        },
        {
          title: "Generate an initial ranking",
          text: "When a signed-in user requests matches, the Flask service uses the trained model to score potential matches for that user. It returns a ranked list to the Next.js client.",
        },
        {
          title: "Adjust the ranking in the client",
          text: "The client evaluates each candidate against the signed-in user's preferences and gives more weight to matches on traits the user marked as important. It then sorts the candidates again using the adjusted scores.",
        },
        {
          title: "Display the match cards",
          text: "The app displays potential matches as profile cards in the final ranked order. The first cards are the candidates who ranked highest after both the model prediction and the client-side adjustment.",
        },
        {
          title: "Keep learning from swipes",
          text: "Likes and dislikes are saved as new training data. Every 24 hours the model is retrained on the latest swipes, so the rankings improve as people use the app.",
        },
      ],
    },
    features: [
      "Sign-in with NextAuth.js, a profile survey, a deal-breakers step, and a swipe screen to like or dislike matches",
      "Each pair of users is compared on 128 compatibility traits, as the difference between their trait values, and scaled before reaching the neural network",
      "A Flask API with three endpoints: /predict to score matches, /retrain to retrain the model, and /modelupdate to load the newest model",
      "A retraining pipeline pulls swipes and profiles from the database, turns them into weighted compatibility scores, and updates the model with the new data",
      "The trained model and its training data are kept in Amazon S3, so a new container always loads the latest version",
      "Retraining runs automatically every 24 hours with Amazon EventBridge and AWS Lambda, and the service logs go to CloudWatch",
      "The Docker image is stored in Amazon ECR and runs on ECS Fargate",
    ],
    stack: [
      {
        area: "Web app",
        items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      },
      {
        area: "Auth & data",
        items: ["NextAuth.js", "Prisma", "PostgreSQL", "Neon"],
      },
      {
        area: "Machine learning",
        items: ["Python", "Flask", "TensorFlow", "Keras", "NumPy"],
      },
      {
        area: "Cloud & deploy",
        items: [
          "Docker",
          "AWS ECS Fargate",
          "Amazon ECR",
          "Amazon S3",
          "AWS Lambda",
          "EventBridge",
          "CloudWatch",
        ],
      },
    ],
  },
  {
    slug: "insurance-claims",
    title: "Insurance Claim Prediction",
    tagline:
      "Predicts whether a policy will have a claim, and how much it will cost.",
    summary:
      "A machine learning project that predicts insurance claim amounts from 18 anonymous policy features, trained on 70,000 policies where most have no claim at all. Our team of five each built and compared models across three checkpoints. I built Models 9 and 10: multi-stage pipelines that first predict whether a claim happens, then how large it is.",
    year: "2025",
    kind: "Team",
    team: "BCIT team of 5",
    category: "Machine learning",
    tags: ["Python", "LightGBM", "XGBoost", "CatBoost", "scikit-learn"],
    features: [
      "Stage 1 predicts whether a claim happens, with an ensemble of LightGBM, XGBoost and CatBoost classifiers",
      "The decision threshold is tuned for the best F1 score, since claims are rare",
      "Stage 2 splits claims into small and large, and a separate regressor predicts each one's cost",
      "Claim costs use a blend of a Tweedie regressor and a log-scale regressor, which handle the long tail of large claims",
      "Feature engineering with squares, logs, interactions, row statistics and PCA",
      "Evaluated with MAE and F1 on a held-out validation set",
    ],
    stack: [
      { area: "Language", items: ["Python", "pandas", "NumPy"] },
      {
        area: "Models",
        items: ["LightGBM", "XGBoost", "CatBoost", "scikit-learn"],
      },
    ],
  },
  {
    slug: "abalone-ai",
    title: "Abalone AI",
    tagline:
      "The Abalone board game with a heuristic AI opponent, C++ engine and Python UI.",
    summary:
      "An interactive version of the Abalone board game with an AI opponent built on heuristic search. Game logic and AI run in C++ for speed, connected with pybind11 to a PyQt5 desktop interface.",
    year: "2025",
    kind: "Team",
    team: "BCIT team project",
    category: "Desktop game · AI",
    tags: ["C++", "Python", "PyQt5", "pybind11"],
    features: [
      "Heuristic-based AI opponent with transposition tables",
      "C++ backend for fast simulation and move search",
      "PyQt5 graphical interface",
      "Runs on macOS and Windows with one-step setup scripts",
      "Standalone Windows build packaged with Nuitka",
    ],
    stack: [
      { area: "Engine & AI", items: ["C++17", "CMake", "pybind11"] },
      { area: "Interface", items: ["Python", "PyQt5", "Pillow", "Nuitka"] },
    ],
    repo: gh("Abalone"),
  },
  {
    slug: "bestreads",
    title: "BestReads",
    tagline:
      "An Android app to discover books and organize your reading lists.",
    summary:
      "A mobile app for discovering, saving and organizing books, powered by the Google Books API. Inspired by Goodreads, with a focus on simplicity.",
    year: "2025",
    kind: "Team",
    team: "Built with Danton Soares",
    category: "Android app",
    tags: ["Kotlin", "Jetpack Compose", "Room"],
    features: [
      "Search any keyword or genre with the Google Books API",
      "Recommendations in the user's own language and region",
      "Save books to Read, Reading or Want to Read lists",
      "Lists are stored on the phone with Room, and duplicates are prevented",
      "Copy a list to the clipboard as formatted text",
    ],
    stack: [
      {
        area: "Mobile",
        items: ["Kotlin", "Jetpack Compose", "Material 3", "Coil"],
      },
      { area: "Data", items: ["Room", "Google Books API"] },
    ],
    repo: gh("BookShop"),
  },
  {
    slug: "roborental",
    title: "RoboRental",
    tagline: "Rent assistant robots from stations near you, found on a map.",
    summary:
      "A web app for renting assistant robots. Users find robot stations on a map, pick a service such as cleaning, cooking or tutoring, and order a robot from the closest station with one in stock. Business owners restock stations, and admins manage services and approve business owners.",
    year: "2024",
    kind: "Team",
    team: "BCIT team of 5",
    category: "Full-stack web app",
    tags: ["Node.js", "Express", "MongoDB", "Google Maps"],
    features: [
      "Sign up with email or Google, and reset passwords with a one-time email code",
      "Map of stations sorted by bookmarks and distance",
      "Checkout with server-side pricing and an atomic stock update (payment is simulated)",
      "Robots return to their station automatically after an hour, even after a restart",
      "Business owner requests, admin approval and service management",
      "AI chatbot that helps users find the right service",
    ],
    stack: [
      {
        area: "Backend",
        items: [
          "Node.js",
          "Express",
          "EJS",
          "MongoDB Atlas",
          "Passport",
          "Joi",
          "Nodemailer",
        ],
      },
      {
        area: "Frontend",
        items: ["JavaScript", "Bootstrap", "jQuery", "Google Maps API"],
      },
      { area: "Deploy", items: ["Render"] },
    ],
    repo: gh("2800-202410-BBY11"),
    image: "/projects/roborental.webp",
    live: "https://two800-202410-bby11-3.onrender.com/",
  },
  {
    slug: "er-wait-times",
    title: "ER Wait Times",
    tagline:
      "Find the nearest Metro Vancouver emergency room and see its wait time.",
    summary:
      "A web app to help people in Metro Vancouver spend less time waiting in emergency rooms. It finds the hospitals near you and shows average wait times, calculated from what users report.",
    year: "2023",
    kind: "Team",
    team: "BCIT team project",
    category: "Web app",
    tags: ["JavaScript", "Firebase", "Google Maps"],
    features: [
      "Finds the nearest hospitals from the user's location",
      "Average wait times by time of day, built from user reports",
      "Times a visit automatically when the user enters and leaves the hospital area",
      "Bookmark hospitals and submit wait-time reviews",
    ],
    stack: [
      { area: "Frontend", items: ["HTML", "CSS", "JavaScript", "Bootstrap"] },
      { area: "Backend", items: ["Firebase", "Firestore", "Google Maps API"] },
    ],
    repo: gh("1800_202330_BBY03"),
  },
];

// The order projects are shown in, on the Projects page and the Home slider.
// A project missing from this list goes at the end.
const displayOrder = [
  "career-pathways", // GigsUp (hidden, employer link only)
  "ai-dating-app", // Conscious Connection (hidden, employer link only)
  "roborental",
  "game-discovery",
  "helpdesk",
  "issue-tracker",
  "insurance-claims",
  "abalone-ai",
  "bestreads",
  "er-wait-times",
  "finance-tracker",
];

const rank = (slug: string) => {
  const index = displayOrder.indexOf(slug);
  return index === -1 ? displayOrder.length : index;
};

export const orderedProjects = [...projects].sort(
  (a, b) => rank(a.slug) - rank(b.slug),
);
