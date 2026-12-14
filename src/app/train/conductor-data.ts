export type ConductorLink = "cv" | "email" | "github" | "linkedin" | "readersUniverse" | "portfolio";

export const MODEL = { id: "Xenova/bge-small-en-v1.5", pooling: "cls" } as const;

export interface Intent {
  id: string;
  topic?: string;
  examples: string[];
  keywords: string[];
  answer: string;
  go?: { coach: string; exhibit?: string };
  links?: ConductorLink[];
}

export const greeting =
  "Tickets, please! Only joking. I'm the conductor, and I know this train inside out. Ask me anything about Beth's work, or pick a question below.";

export const fallback =
  "I'm only the conductor, so that one's beyond me. Try one of the questions below, or ask Beth herself in the dining car.";

export const DOWNLOAD_SIZE = "about 40 MB";

export const downloadAsk = `Before I answer: typed questions use a small AI model that runs on your device. It's a one-off download of ${DOWNLOAD_SIZE}, then it's kept for next time. Or I can give quick answers now by matching keywords, with no download.`;

export const downloadNudge = "I'll answer that too once you've chosen: download the model, or quick answers.";

export interface Suggestion {
  text: string;
  intent: string;
}

export const suggestions: Suggestion[] = [
  { text: "Has she used C#?", intent: "csharp" },
  { text: "What's her best project?", intent: "best-project" },
  { text: "Is she open to contract work?", intent: "looking" },
  { text: "How do you work?", intent: "conductor" },
  { text: "Can I see something in React?", intent: "react" },
  { text: "What did she do at Jisc?", intent: "jisc" },
  { text: "Does she write tests?", intent: "testing" },
  { text: "Where is she based?", intent: "location" },
  { text: "What are her skills?", intent: "skills" },
  { text: "Has she worked with AI?", intent: "ai-experience" },
  { text: "Where did she travel?", intent: "travel" },
  { text: "Can I see her CV?", intent: "cv" },
  { text: "How was this train built?", intent: "site" },
  { text: "Why should we hire her?", intent: "why-hire" },
];

export const intents: Intent[] = [
  {
    id: "hello",
    examples: [
      "hi",
      "hello there",
      "hey",
      "good morning",
      "who are you",
      "what can you do",
      "hi there",
      "hey!",
      "good afternoon",
      "howdy",
      "anyone there?",
    ],
    keywords: ["hi", "hello", "hey", "hiya", "morning", "afternoon", "evening"],
    answer:
      "Hello! I'm the conductor. Ask me about Beth's skills, her projects or the kind of job she's after, and I'll point you to the right carriage.",
  },
  {
    id: "bank-feeds",
    topic: "What's Bank Feeds MCP?",
    examples: [
      "tell me about the bank feeds project",
      "what is Bank Feeds MCP",
      "has she built an MCP server",
      "MCP?",
      "Model Context Protocol",
      "has she used Claude",
      "has she built tools for AI agents",
      "has she worked with bank data",
      "has she worked with financial data",
      "fintech experience",
      "has she built a data pipeline",
      "data engineering experience",
      "has she done ETL",
      "the bakery project",
      "what has she built since she got home",
    ],
    keywords: [
      "mcp", "bank", "banks", "banking", "feeds", "fintech", "financial", "finance", "pipeline",
      "etl", "claude", "anthropic", "agents", "statements", "bakery", "protocol",
    ],
    answer:
      "Bank Feeds MCP takes messy statements from three made-up banks, cleans them into one Postgres database and serves them to Claude through an MCP server, so you can ask about a bakery's money. It's C# on .NET 10 with more than 300 tests, and the server can only read the data, never change it.",
    go: { coach: "home-straight", exhibit: "bank-feeds" },
  },
  {
    id: "about",
    topic: "Who is Beth?",
    examples: [
      "who is Beth",
      "tell me about Beth",
      "give me a quick summary of her",
      "what does she do",
      "what is her background",
      "describe her in a few sentences",
      "who is she",
      "tell me about Beth Ashcroft",
      "a quick overview of Beth",
      "what has her career been like",
      "summarise her career so far",
    ],
    keywords: ["beth", "summary", "background", "about", "overview", "herself"],
    answer:
      "Beth's a full stack developer from Wigan. She spent nearly four years building C#/.NET and SQL systems at HESA and Jisc, then taught herself React and TypeScript while travelling Europe in 2026. Her biggest project is the Readers Universe, a social reading app she designed and built on her own.",
    go: { coach: "backend-era" },
  },
  {
    id: "csharp",
    topic: "Has she used C#?",
    examples: [
      "has she used C#",
      "does she know .NET",
      "how much C# experience does she have",
      "ASP.NET experience",
      "how many years of backend experience",
      "is she a .NET developer",
      "how long has she been using C sharp",
      "is she a C sharp developer",
      "C# experience?",
      "does she do backend work",
      "is she a backend developer",
      "what backend languages does she use",
      ".NET Core experience",
      "dotnet",
      ".NET?",
      "how good is she with .NET",
    ],
    keywords: ["c#", "csharp", "dotnet", "net", "asp.net", "backend", "back-end"],
    answer:
      "Nearly four years of it. At HESA and Jisc she delivered C#/.NET and SQL features end to end on the Graduate Outcomes platform, releasing through Azure DevOps. The Readers Universe API is ASP.NET Core on .NET 10, too.",
    go: { coach: "backend-era" },
  },
  {
    id: "sql",
    topic: "Does she know SQL?",
    examples: [
      "does she know SQL",
      "database experience",
      "can she write SQL queries",
      "has she used SQL Server or Postgres",
      "is she good with databases",
      "SQL?",
      "how good is her SQL",
      "has she worked with databases",
      "has she written stored procedures",
      "PostgreSQL experience",
    ],
    keywords: ["sql", "database", "databases", "postgres", "postgresql", "queries", "query", "server"],
    answer:
      "Plenty. Her star exhibit from Jisc is a daily compliance check: SQL that ran against graduate records every morning and emailed the team anything that needed attention, like contact details kept past data protection limits or graduates asking to be removed. She also built an audit table that logs every file download. These days it's PostgreSQL behind the Readers Universe.",
    go: { coach: "backend-era", exhibit: "daily-check" },
  },
  {
    id: "react",
    topic: "Does she know React?",
    examples: [
      "does she know React",
      "TypeScript experience",
      "what are her front end skills",
      "show me something she built in React",
      "can she do frontend development",
      "JavaScript frameworks",
      "can she build user interfaces",
      "React?",
      "TypeScript?",
      "is she good at front end",
      "frontend skills",
      "has she built anything in React",
      "can she build web apps",
      "has she used Vite",
      "React Router and Vite",
      "JavaScript skills",
    ],
    keywords: [
      "react", "typescript", "frontend", "front-end", "javascript", "ui", "interface", "interfaces",
      "vite",
    ],
    answer:
      "She taught herself React and TypeScript in 2026 and built four apps while travelling, from a joke generator to a skincare diary. The Readers Universe front end is React 19 and TypeScript as well.",
    go: { coach: "on-the-road" },
  },
  {
    id: "best-project",
    topic: "What's her best project?",
    examples: [
      "what is her best project",
      "what is she proudest of",
      "what's the biggest thing she has built",
      "tell me about the Readers Universe",
      "show me a full stack app",
      "has she built anything on her own",
      "tell me about her book app",
      "the social reading app",
      "what is her main side project",
      "show me her best work",
      "what is thereadersuniverse.com",
      "what are her projects",
      "her portfolio projects",
      "what is the Readers Universe",
      "her biggest app",
      "what is she working on now",
      "has she launched an app",
      "which project should I look at",
      "main project?",
      "her main portfolio piece",
      "what has she shipped herself",
    ],
    keywords: [
      "best", "proudest", "biggest", "flagship", "readers", "universe", "thereadersuniverse.com",
      "full", "stack", "solo",
    ],
    answer:
      "The Readers Universe: a social reading app she designed and built on her own, with a React front end, an ASP.NET Core API and PostgreSQL. It's live, with over 300 commits since April, and it has live chat, reviews, book lending and fifteen genre worlds. Those are the planets above the dome car.",
    go: { coach: "readers-universe", exhibit: "ru-app" },
    links: ["readersUniverse"],
  },
  {
    id: "api",
    topic: "Has she built an API?",
    examples: [
      "has she built an API",
      "REST API experience",
      "backend architecture",
      "how does she handle authentication",
      "background jobs and workers",
      "has she used Entity Framework",
      "API experience?",
      "has she built a web API",
      "how does sign in work in the Readers Universe",
      "Google sign-in",
      "the backend architecture of her app",
      "has she rate limited logins",
      "how does login work",
      "Entity Framework Core",
    ],
    keywords: [
      "api", "apis", "rest", "authentication", "auth", "login", "workers", "architecture", "entity",
      "framework", "endpoints", "endpoint", "logins", "limiting",
    ],
    answer:
      "Yes. The Readers Universe API is ASP.NET Core on .NET 10 with Entity Framework Core and PostgreSQL. It has Google sign-in, rate-limited logins, and background workers that sort books into genre worlds and send loan reminders.",
    go: { coach: "readers-universe", exhibit: "ru-api" },
  },
  {
    id: "realtime",
    topic: "Has she built live features?",
    examples: [
      "has she used SignalR",
      "websockets",
      "real time features",
      "push notifications",
      "has she built live chat",
      "how does the messaging in her app work",
      "instant messages between readers",
      "SignalR?",
      "chat functionality",
      "how do notifications work",
      "websockets?",
      "anything real time?",
      "live updates",
      "instant notifications",
    ],
    keywords: [
      "signalr", "websocket", "websockets", "realtime", "real-time", "live", "chat", "push",
      "notifications", "messaging", "messages", "sockets", "socket",
    ],
    answer:
      "The Readers Universe has live messaging with SignalR. It catches up after a dropped connection, and phone notifications go through a background queue, so a slow push service never holds the app up.",
    go: { coach: "readers-universe", exhibit: "ru-live" },
  },
  {
    id: "testing",
    topic: "Does she write tests?",
    examples: [
      "does she write tests",
      "unit testing experience",
      "has she used xUnit or Jest",
      "how does she test her code",
      "automated testing",
      "tests?",
      "does she test her code",
      "testing experience",
      "integration tests",
      "unit testing in C#",
      "how does she make sure her code does not break",
      "QA?",
      "quality assurance",
      "does she do TDD",
    ],
    keywords: ["test", "tests", "testing", "xunit", "jest", "unit", "tdd", "qa", "quality"],
    answer:
      "She does. She writes xUnit tests for C# and Jest tests for JavaScript, which she picked up on her apprenticeship. On the Readers Universe, GitHub Actions runs the API and front end tests on every push.",
    go: { coach: "readers-universe", exhibit: "ru-api" },
  },
  {
    id: "devops",
    topic: "How does she deploy?",
    examples: [
      "does she know Azure",
      "cloud experience",
      "CI/CD pipelines",
      "DevOps and deployment",
      "has she used Docker",
      "GitHub Actions",
      "has she set up a build pipeline",
      "how does she ship code to production",
      "CI/CD?",
      "deployment experience",
      "how are her apps deployed",
      "GitHub Actions pipelines",
      "Docker experience",
      "where are her apps hosted",
    ],
    keywords: [
      "azure", "cloud", "ci", "cd", "ci/cd", "devops", "deploy", "deployment", "docker", "pipelines",
      "actions", "host", "hosted", "hosting", "render", "neon", "pipeline",
    ],
    answer:
      "At Jisc she released through Azure DevOps. For the Readers Universe she runs the API in Docker on Render, the database on Neon and the tests on GitHub Actions, all on free plans.",
    go: { coach: "backend-era", exhibit: "toolkit" },
  },
  {
    id: "accessibility",
    topic: "Does she care about accessibility?",
    examples: [
      "does she care about accessibility",
      "WCAG experience",
      "screen reader support",
      "inclusive design",
      "a11y",
      "accessibility?",
      "screen reader testing",
      "is she accessibility aware",
      "keyboard navigation",
      "testing with axe",
      "does she test with screen readers",
      "screen readers?",
    ],
    keywords: [
      "accessibility", "accessible", "a11y", "wcag", "screen", "reader", "inclusive", "keyboard",
      "readers", "axe",
    ],
    answer:
      "It matters to her. Every page of the Readers Universe was checked with axe on phone and desktop against WCAG 2.2 AA, plus a full run using only the keyboard. This train works from the keyboard too, and stays still if you've asked your device for less motion.",
    go: { coach: "readers-universe", exhibit: "ru-a11y" },
  },
  {
    id: "agile",
    topic: "How does she work in a team?",
    examples: [
      "does she work well in a team",
      "Agile and Scrum experience",
      "has she done pair programming",
      "code reviews",
      "how does she work with others",
      "agile?",
      "teamwork",
      "how does she collaborate",
      "code review experience",
      "does she pair program",
      "stand-ups and sprints",
      "sprint planning",
      "does she do code reviews",
      "scrum ceremonies",
    ],
    keywords: [
      "team", "teamwork", "agile", "scrum", "pair", "programming", "review", "reviews", "sprint",
      "sprints", "collaborate", "pairing", "colleagues", "standups",
    ],
    answer:
      "At Jisc she worked in a multi-domain Agile squad: stand-ups, sprint planning and reviews, working on her own or pair programming. Code review was part of the job, too.",
    go: { coach: "backend-era", exhibit: "squad" },
  },
  {
    id: "jisc",
    topic: "What did she do at Jisc?",
    examples: [
      "what did she do at Jisc",
      "tell me about HESA",
      "what was her last job",
      "previous work experience",
      "what is Graduate Outcomes",
      "does she have commercial experience",
      "has she worked in industry",
      "where has she worked",
      "her work history",
      "last job?",
      "HESA?",
      "what was she doing at Jisc",
      "employment history",
    ],
    keywords: [
      "jisc", "hesa", "experience", "commercial", "industry", "previous", "last", "graduate",
      "outcomes", "employer",
    ],
    answer:
      "She was a software developer at HESA and Jisc from June 2022 to February 2026, working on the Graduate Outcomes platform, which follows graduates from university into their careers. She owned an automated data protection check end to end and built the audit logging for file downloads.",
    go: { coach: "backend-era" },
  },
  {
    id: "education",
    topic: "What's her education?",
    examples: [
      "what is her education",
      "does she have a degree",
      "did she go to university",
      "what qualifications does she have",
      "how did she learn to code",
      "tell me about the apprenticeship",
      "where did she study",
      "which university did she go to",
      "qualifications?",
      "university?",
      "degree?",
      "the bootcamps",
      "Northcoders",
      "how was she trained",
      "how did she learn to be a developer",
      "did she study computing",
    ],
    keywords: [
      "education", "degree", "university", "qualifications", "qualification", "learn",
      "apprenticeship", "bootcamp", "bootcamps", "northcoders", "school", "uni", "studied", "study",
      "edge", "hill", "trained",
    ],
    answer:
      "She has a BA in History and an MA in History and Culture from Edge Hill. She got into code through two bootcamps, Heroworx and CodeNation, then did a Level 4 software developer apprenticeship with Northcoders, alternating training with real work at HESA and Jisc.",
    go: { coach: "bootcamps" },
  },
  {
    id: "before",
    topic: "What did she do before coding?",
    examples: [
      "what did she do before coding",
      "why did she study history",
      "is she a career changer",
      "tell me about the museum",
      "early career",
      "how did she get into tech",
      "why did she become a developer",
      "did she work at McDonald's",
      "life before coding",
      "her first jobs",
      "why did she move into tech",
      "previous career",
    ],
    keywords: [
      "history", "before", "career", "change", "changer", "museum", "mcdonalds", "early", "mcdonald",
      "retail", "volunteer", "volunteering",
    ],
    answer:
      "Before code came two history degrees, three years of lunch rushes at McDonald's and a year volunteering at Wigan Life Museum. It all shows up in her work: checking sources, staying calm when it's busy and explaining things clearly.",
    go: { coach: "early-years" },
  },
  {
    id: "looking",
    topic: "What role is she looking for?",
    examples: [
      "is she looking for a job",
      "what kind of role does she want",
      "is she open to contract work",
      "would she do freelance work",
      "permanent or contract",
      "is she available for hire",
      "open to work?",
      "what roles is she interested in",
      "would she do contract work",
      "freelance?",
      "permanent role?",
      "is she on the market",
      "would she work part time",
      "full time?",
      "is she looking for a permanent job",
    ],
    keywords: [
      "looking", "role", "contract", "contracts", "freelance", "permanent", "hire", "hiring",
      "available", "job", "position", "opportunities", "opportunity",
    ],
    answer:
      "She's looking for a permanent developer role. No contracts, so it's a single ticket, no return. The dining car at the end of the train is the place to get in touch.",
    go: { coach: "hire-beth" },
  },
  {
    id: "start",
    topic: "When can she start?",
    examples: [
      "when can she start",
      "what is her notice period",
      "how soon is she available",
      "start date",
      "availability?",
      "start date?",
      "when can she begin",
      "is she free now",
      "could she start soon",
    ],
    keywords: ["start", "notice", "period", "soon", "date", "when"],
    answer:
      "She finished at Jisc in February 2026 and she's back from Europe now. For a start date, it's best to ask her directly in the dining car.",
    go: { coach: "hire-beth" },
  },
  {
    id: "location",
    topic: "Where is she based?",
    examples: [
      "where is she based",
      "does she work remotely",
      "would she relocate",
      "where does she live",
      "is she open to hybrid working",
      "could she come into our office",
      "would she work in London",
      "is she willing to move",
      "location?",
      "remote?",
      "hybrid?",
      "where in the UK is she",
      "would she come to the office",
      "relocation?",
    ],
    keywords: [
      "where", "based", "remote", "remotely", "relocate", "live", "location", "hybrid", "office",
      "wigan", "uk", "located", "move", "north", "west", "manchester", "london", "commute",
    ],
    answer:
      "She's from Wigan, in the north west of England, and her CV lists her as UK, remote. For anything more, like office days, ask her in the dining car.",
    go: { coach: "hire-beth" },
  },
  {
    id: "earnings",
    topic: "Do her apps make money?",
    examples: [
      "has she made money off any apps",
      "has she made money from her apps",
      "do her apps make money",
      "are any of her projects profitable",
      "does the Readers Universe make money",
      "is the Readers Universe monetised",
      "is the Readers Universe a business",
      "has she sold an app",
      "does she earn anything from her projects",
      "any revenue from her apps",
      "has she made any money as an indie developer",
    ],
    keywords: [
      "money", "profit", "profitable", "revenue", "monetise", "monetize", "monetised", "monetized",
      "earn", "earned", "earnings", "income", "sold", "sales",
    ],
    answer:
      "Not yet. Her apps are portfolio projects, built to learn and to show what she can do, rather than to make money.",
  },
  {
    id: "salary",
    topic: "What salary is she after?",
    examples: [
      "what are her salary expectations",
      "how much does she want to be paid",
      "what is her day rate",
      "pay expectations",
      "salary?",
      "rate?",
      "how much does she charge",
      "pay?",
      "what package is she after",
      "how much money is she after",
      "what would she want to be paid",
    ],
    keywords: ["salary", "pay", "paid", "rate", "money", "compensation", "expectations"],
    answer: "That's one for Beth, not the conductor. Send her a message from the dining car.",
    go: { coach: "hire-beth" },
  },
  {
    id: "contact",
    topic: "How do I contact her?",
    examples: [
      "how do I contact her",
      "what is her email address",
      "how can I get in touch",
      "can I message her",
      "what is her phone number",
      "how can I reach her",
      "how do I get hold of Beth",
      "contact?",
      "email?",
      "LinkedIn?",
      "get in touch",
      "can I hire her",
      "how do I speak to her",
    ],
    keywords: ["contact", "email", "touch", "message", "phone", "reach", "linkedin", "call"],
    answer:
      "Email her at bethashcroft1998@gmail.com, use the form in the dining car at the end of the train, or find her on LinkedIn.",
    go: { coach: "hire-beth" },
    links: ["email", "linkedin"],
  },
  {
    id: "cv",
    topic: "Can I see her CV?",
    examples: [
      "can I see her CV",
      "download her resume",
      "where is her CV",
      "resume",
      "CV?",
      "CV download",
      "her resume please",
      "where can I find her CV",
      "PDF of her CV",
    ],
    keywords: ["cv", "resume", "download", "pdf"],
    answer: "Here you go: her CV, fresh off the printer.",
    links: ["cv"],
  },
  {
    id: "github",
    topic: "Where's her code?",
    examples: [
      "where is her GitHub",
      "can I see her code",
      "source code",
      "show me her repositories",
      "GitHub?",
      "code samples",
      "show me her code",
      "repositories?",
      "is her work open source",
    ],
    keywords: ["github", "code", "source", "repo", "repos", "repository", "repositories", "samples"],
    answer:
      "Most of her code is on GitHub, including this train. The Readers Universe repository is private, but the app itself is live.",
    links: ["github"],
  },
  {
    id: "conductor",
    topic: "How do you work?",
    examples: [
      "how do you work",
      "are you an AI",
      "are you ChatGPT",
      "are you Claude",
      "how does this chatbot work",
      "what model are you",
      "are you a real person",
      "is what I type sent to a server",
      "do you store my questions",
      "is this chat private",
      "does anything I type leave my device",
      "are you a large language model",
      "what are you",
      "how do you answer questions",
      "is my data safe",
      "are you a bot",
      "how do you know about Beth",
      "who built you",
      "are you an AI chatbot",
      "is this a large language model",
      "where do your answers come from",
      "do my messages get sent anywhere",
      "are you a person or a bot",
    ],
    keywords: [
      "chatgpt", "bot", "model", "real", "person", "conductor", "privacy", "private", "llm", "data",
      "safe",
    ],
    answer:
      "I'm a small AI model running right here in your browser. I turn your question into numbers, find the prepared answer that means the closest thing, and show you that. Nothing you type leaves your device, and because every answer was written from her CV and this train, I can't make things up about her.",
  },
  {
    id: "ai-experience",
    topic: "Has she worked with AI?",
    examples: [
      "has she worked with AI",
      "does she have LLM experience",
      "machine learning",
      "has she used the Gemini API",
      "has she built a chatbot",
      "has she used OpenAI or other AI APIs",
      "has she built anything with artificial intelligence",
      "AI?",
      "has she used AI APIs",
      "LLMs",
      "generative AI experience",
      "has she built anything with AI",
      "has she worked with large language models",
      "has she built with LLM APIs",
      "AI projects?",
    ],
    keywords: [
      "ai", "llm", "llms", "machine", "learning", "gemini", "chatbot", "openai", "integrated",
      "integrate",
    ],
    answer:
      "She built a chatbot on Gemini 2.5 Flash Lite in React and TypeScript, and an MCP server in C# that lets Claude answer questions about a bakery's bank statements. And I'm part of her portfolio too: a small AI model that runs in your browser with no server at all.",
    go: { coach: "on-the-road", exhibit: "chat-bot" },
  },
  {
    id: "site",
    topic: "How was this train built?",
    examples: [
      "how was this train built",
      "what is this website made with",
      "tech stack of this site",
      "how does this site work",
      "what framework is this portfolio built with",
      "who made this train website",
      "how was this made",
      "this website's tech stack",
      "what is this site built in",
      "how does this portfolio work",
      "is this site built with React",
      "how long did this take to build",
    ],
    keywords: ["site", "website", "train", "built", "made", "portfolio", "next", "nextjs"],
    answer:
      "This train is Next.js, React and TypeScript with hand-written CSS and no animation libraries. One loop moves the sky, the sun and the scenery as you walk along, and it costs nothing to run.",
    go: { coach: "on-the-road", exhibit: "this-train" },
    links: ["portfolio"],
  },
  {
    id: "travel",
    topic: "Where did she travel?",
    examples: [
      "where did she travel",
      "tell me about her trip around Europe",
      "where has she been",
      "what did she do in 2026",
      "why a train",
      "travel?",
      "Europe?",
      "the year off",
      "her career break",
      "Lisbon",
    ],
    keywords: [
      "travel", "travelled", "traveling", "travelling", "trip", "europe", "lisbon", "rome", "split",
      "bratislava", "tenerife", "canaria", "2026", "break", "countries", "cities", "visited", "visit",
    ],
    answer:
      "In 2026 she spent six months travelling: Lisbon, Rome, Split, Bratislava, Gran Canaria and Tenerife, with a summer at home in the middle. She built most of her React projects along the way. Look out of the windows and you'll see the route.",
    go: { coach: "off-duty", exhibit: "europe" },
  },
  {
    id: "hobbies",
    topic: "What are her hobbies?",
    examples: [
      "what are her hobbies",
      "what does she do for fun",
      "interests outside work",
      "what does she like to read",
      "does she like football",
      "what does she do at the weekend",
      "which team does she support",
      "hobbies?",
      "free time",
      "reading?",
      "Wigan Athletic",
      "what is she into",
      "spare time",
    ],
    keywords: [
      "hobbies", "hobby", "fun", "interests", "read", "reading", "books", "football", "wigan",
      "athletic", "spare", "follow", "favourite",
    ],
    answer:
      "Reading, mostly thrillers with a twist she didn't see coming, and Wigan Athletic, in good seasons and bad. Up the Tics!",
    go: { coach: "off-duty" },
  },
  {
    id: "skills",
    topic: "What are her skills?",
    examples: [
      "what are her skills",
      "what is her tech stack",
      "what languages does she know",
      "list her technologies",
      "what tools does she use",
      "skills?",
      "what does she know",
      "core skills",
      "technical skills",
      "her toolkit",
      "strongest languages",
    ],
    keywords: ["skills", "stack", "languages", "technologies", "tools", "tech", "frameworks", "strongest"],
    answer:
      "C#, SQL, TypeScript and JavaScript, with .NET, ASP.NET Core, React, REST APIs, Azure DevOps, SQL Server, PostgreSQL, Git, xUnit and Jest. Her CV has the full list.",
    links: ["cv"],
  },
  {
    id: "other-languages",
    topic: "Does she know other languages?",
    examples: [
      "does she know Python",
      "has she used Java",
      "does she know PHP",
      "other programming languages",
      "does she know Go or Rust",
      "any other languages",
      "does she know other languages besides C#",
      "mobile development",
      "does she code in Java",
      "Kotlin?",
      "Swift?",
      "what about other languages like Ruby or Go",
    ],
    keywords: [
      "python", "java", "php", "golang", "ruby", "kotlin", "swift", "rust", "c++", "scala", "perl",
      "elixir", "dart", "mobile",
    ],
    answer:
      "Python came up on her bootcamp and apprenticeship, but her main languages are C#, SQL and TypeScript.",
    go: { coach: "bootcamps", exhibit: "northcoders" },
  },
  {
    id: "why-hire",
    topic: "Why should we hire her?",
    examples: [
      "why should we hire her",
      "what makes her stand out",
      "what are her strengths",
      "what is she good at",
      "what makes her a strong candidate",
      "why her",
      "strengths?",
      "what makes her good",
      "give me a reason to hire her",
      "what would she bring",
      "sell her to me in a sentence",
      "is she any good",
      "is she a strong developer",
      "convince me to hire her",
      "what is she best at",
    ],
    keywords: [
      "why", "stand", "strengths", "strength", "good", "qualities", "convince", "bring", "reason",
      "sell",
    ],
    answer:
      "She's shipped production C#/.NET and SQL for nearly four years, then designed and built a full stack app on her own. She takes the unglamorous parts seriously, like data protection, tests and accessibility, and thanks to those history degrees she explains things clearly.",
    go: { coach: "hire-beth" },
  },
  {
    id: "skinroutine",
    topic: "What's SkinRoutine?",
    examples: [
      "tell me about SkinRoutine",
      "the skincare app",
      "has she used Supabase",
      "skincare app",
      "Supabase?",
      "allergen tracking",
      "the SkinRoutine app",
      "the skin care diary",
    ],
    keywords: [
      "skinroutine", "skincare", "skin", "supabase", "allergens", "ingredients", "allergen",
      "tracker",
    ],
    answer:
      "SkinRoutine is a skincare diary. It tracks morning and evening routines, reads product ingredient lists and flags anything you've logged as an allergen. It's React and TypeScript with Supabase.",
    go: { coach: "on-the-road", exhibit: "skinroutine" },
  },
  {
    id: "joke",
    examples: [
      "tell me a joke",
      "make me laugh",
      "say something funny",
      "do you know any jokes",
      "joke?",
      "be funny",
      "entertain me",
    ],
    keywords: ["joke", "jokes", "funny", "laugh"],
    answer:
      "I'm a conductor, not a comedian. But Beth built a joke generator in Lisbon, and it's much funnier than me.",
    go: { coach: "on-the-road", exhibit: "joke-generator" },
  },
  {
    id: "tickets",
    examples: [
      "how much is a ticket",
      "where do I buy a ticket",
      "do I need a ticket",
      "how much does it cost to ride",
      "can you book me a train",
      "is it free",
      "ticket price",
      "fares?",
      "is this a real train",
    ],
    keywords: ["ticket", "tickets", "fare", "cost", "price", "ride"],
    answer:
      "This train's free to ride, so no ticket needed. If you'd like to hire Beth, that's a single ticket, no return, from the dining car.",
    go: { coach: "hire-beth" },
  },
  {
    id: "personal",
    examples: [
      "how old is she",
      "is she married",
      "does she have children",
      "is she single",
      "what is her home address",
      "what does she look like",
      "age?",
      "is she seeing anyone",
      "where exactly does she live",
      "family?",
      "her personal life",
    ],
    keywords: [
      "old", "age", "married", "single", "children", "kids", "boyfriend", "girlfriend", "partner",
      "address", "birthday", "family", "relationship", "personal",
    ],
    answer:
      "That's off my timetable. I only know about Beth's work, and anything else is hers to share.",
  },
  {
    id: "thanks",
    examples: [
      "thanks",
      "thank you",
      "cheers",
      "that's great, thanks",
      "bye",
      "see you later",
      "thank you very much",
      "cheers mate",
      "nice one, thanks",
      "bye for now",
      "that's all I needed",
      "ta",
      "thanks!",
      "many thanks",
    ],
    keywords: ["thanks", "thank", "cheers", "bye", "goodbye", "ta"],
    answer: "You're welcome. Enjoy the rest of the ride, and do stop by the dining car on your way out.",
    go: { coach: "hire-beth" },
  },
  {
    id: "ok",
    examples: ["ok", "okay", "cool", "nice", "got it", "interesting", "I see", "right then"],
    keywords: ["ok", "okay", "cool", "nice"],
    answer: "Anything else you'd like to know? The questions below are a good place to start.",
  },
  {
    id: "elsewhere",
    examples: [
      "what's the weather like",
      "what is the capital of France",
      "write me a poem",
      "can you help with my homework",
      "what time is it",
      "recommend me a film",
      "what is the meaning of life",
      "who won the match last night",
      "write some code for me",
      "who is the prime minister",
      "translate something for me",
      "what's the news today",
      "what's the time",
      "solve this maths problem",
      "give me a recipe",
      "who is the president",
      "write an essay for me",
      "what are stock prices doing",
      "what time is it in Tokyo",
      "tell me about trains around the world",
    ],
    keywords: [
      "weather", "capital", "poem", "homework", "film", "movie", "news", "translate", "recipe",
      "president", "essay", "maths", "math",
    ],
    answer:
      "That's not on this line, I'm afraid. I only know about Beth and this train, so try asking me about her work.",
  },
];

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "can", "could", "did", "do", "does", "for", "from",
  "has", "have", "her", "i", "in", "is", "it", "me", "my", "of", "on", "or", "she", "so", "tell",
  "that", "the", "this", "to", "was", "we", "what", "whats", "with", "would", "you", "your", "beths",
]);

const lowerWithoutAccents = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export function tokens(text: string) {
  return lowerWithoutAccents(text)
    .replace(/[^a-z0-9#+./\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[./-]+|[./-]+$/g, ""))
    .filter((t) => t && !STOP_WORDS.has(t));
}

const keywordCounts = new Map<string, number>();
for (const intent of intents) {
  for (const k of intent.keywords) keywordCounts.set(k, (keywordCounts.get(k) ?? 0) + 1);
}

export function keywordScores(question: string) {
  const words = new Set(tokens(question));
  return intents.map((intent) => {
    let score = 0;
    for (const k of intent.keywords) {
      if (words.has(k)) score += 1 / (keywordCounts.get(k) ?? 1);
    }
    return score;
  });
}

const matchKey = (text: string) =>
  lowerWithoutAccents(text)
    .replace(/[^a-z0-9#+\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const intentByExample = new Map<string, Intent>();
for (const intent of intents) {
  for (const example of intent.examples) {
    const key = matchKey(example);
    if (key && !intentByExample.has(key)) intentByExample.set(key, intent);
  }
}

const KEYWORD_THRESHOLD = 0.5;

export function keywordMatch(question: string) {
  const exact = intentByExample.get(matchKey(question));
  if (exact) return exact;
  const scores = keywordScores(question);
  let best = -1;
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] > 0 && (best < 0 || scores[i] > scores[best])) best = i;
  }
  return best >= 0 && scores[best] >= KEYWORD_THRESHOLD ? intents[best] : null;
}

export interface Tuning {
  floor: number;
  keyword: number;
  keywordCap: number;
  addressee: number;
  margin: number;
  rescue: number;
}

export const TUNING: Tuning = {
  floor: 0.74,
  keyword: 0.03,
  keywordCap: 0.06,
  addressee: 0.08,
  margin: 0.02,
  rescue: 1.5,
};

export interface Match {
  intent: Intent | null;
  alternatives: Intent[];
}

const YOU_WORDS = new Set(["you", "your", "yours", "yourself", "u"]);
const HER_WORDS = new Set(["she", "her", "hers", "herself", "beth", "beths"]);
const ABOUT_THE_CONDUCTOR = new Set(["conductor"]);

function addressee(question: string) {
  const words = question.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/);
  return {
    you: words.some((w) => YOU_WORDS.has(w)),
    her: words.some((w) => HER_WORDS.has(w)),
  };
}

const offerable = (intent: Intent) => Boolean(intent.topic);

export function decide(similarities: number[], question: string, tuning: Tuning = TUNING): Match {
  if (!/[a-z0-9]/i.test(question)) return { intent: null, alternatives: [] };
  const bonus = keywordScores(question);
  const { you, her } = addressee(question);
  const scores = intents.map((intent, i) => {
    let score = similarities[i] + Math.min(bonus[i] * tuning.keyword, tuning.keywordCap);
    if (ABOUT_THE_CONDUCTOR.has(intent.id)) {
      if (her) score -= tuning.addressee;
      else if (you) score += tuning.addressee;
    }
    return score;
  });
  const order = scores.map((_, i) => i).sort((a, b) => scores[b] - scores[a]);
  const [first, second] = order;
  const top = intents[first];

  if (scores[first] >= tuning.floor) {
    const close = scores[first] - scores[second] < tuning.margin;
    const alternatives = close && offerable(top) && offerable(intents[second]) ? [intents[second]] : [];
    return { intent: top, alternatives };
  }

  let strongest = -1;
  let tied = false;
  for (let i = 0; i < bonus.length; i++) {
    if (strongest < 0 || bonus[i] > bonus[strongest]) {
      strongest = i;
      tied = false;
    } else if (bonus[i] === bonus[strongest]) tied = true;
  }
  if (strongest >= 0 && !tied && bonus[strongest] >= tuning.rescue) {
    return { intent: intents[strongest], alternatives: [] };
  }
  return { intent: null, alternatives: [] };
}
