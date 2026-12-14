import type { LucideIcon } from "lucide-react";
import {
  Accessibility,
  Award,
  BadgeCheck,
  Banknote,
  Bot,
  BookOpen,
  Briefcase,
  Calculator,
  CalendarHeart,
  ClipboardList,
  Dog,
  Droplets,
  Gamepad2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Laugh,
  Lightbulb,
  MailCheck,
  Map,
  MessagesSquare,
  Server,
  ShieldCheck,
  ShoppingBasket,
  TrainFront,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";

export const EMAIL = "bethashcroft1998@gmail.com";

export const links = {
  github: "https://github.com/Bethashcroft",
  linkedin: "https://www.linkedin.com/in/bethany-ashcroft-5b12b3180/",
  cv: "/Beth-CV.pdf",
  readersUniverse: "https://thereadersuniverse.com",
  email: `mailto:${EMAIL}`,
};

export interface ExhibitLink {
  label: string;
  href: string;
}

export interface Exhibit {
  id: string;
  title: string;
  date: string;
  medium: string;
  label: string;
  more?: string[];
  links?: ExhibitLink[];
  star?: boolean;
  icon?: LucideIcon;
  object?: "scarf" | "paperback" | "portrait";
}

export type LandmarkId = "wigan" | "lisbon" | "rome" | "split" | "bratislava" | "gran-canaria" | "tenerife";

export type CarriageKind = "gallery" | "dome" | "sleeper" | "dining";

export interface Carriage {
  id: string;
  coach: string;
  title: string;
  years: string;
  intro: string[];
  outcome: string;
  board: { time: string; destination: string; status: string };
  passing: { place: string; when: string; landmark: LandmarkId };
  wall: string;
  kind: CarriageKind;
  exhibits: Exhibit[];
}

const live = (href: string): ExhibitLink => ({ label: "Visit", href });
const code = (repo: string): ExhibitLink => ({
  label: "Code",
  href: `${links.github}/${repo}`,
});

export const carriages: Carriage[] = [
  {
    id: "early-years",
    coach: "A",
    title: "The Early Years",
    years: "2016–2021",
    intro: [
      "Before any code: two history degrees, three years of lunch rushes and a year volunteering at a museum in Wigan.",
      "None of it compiles, but all of it shows up in the work: checking sources, staying calm when it's busy, and explaining things to people who just need them to work.",
    ],
    outcome: "ADMIN ASSISTANT",
    board: { time: "2016", destination: "THE EARLY YEARS", status: "DEPARTED" },
    passing: { place: "Lisbon", when: "March 2026", landmark: "lisbon" },
    wall: "#5a2232",
    kind: "gallery",
    exhibits: [
      {
        id: "history",
        title: "Two history degrees",
        date: "2016–2020",
        medium: "BA (Hons) History · MA History and Culture · Edge Hill University",
        label:
          "Four years of weighing up sources, spotting what's missing from a story and writing it up so other people can follow it. Most of that turns out to be debugging.",
        icon: GraduationCap,
      },
      {
        id: "crew",
        title: "Crew member",
        date: "2016–2019",
        medium: "McDonald's",
        label:
          "Three years of shifts alongside university. Fast-moving systems, strict processes and a queue that doesn't care the fryer is down.",
        icon: BadgeCheck,
      },
      {
        id: "museum",
        title: "Museum volunteer",
        date: "2020",
        medium: "Wigan Life Museum",
        label:
          "A year helping a local museum tell Wigan's story, which is why everything on this train has a proper label.",
        icon: Landmark,
      },
      {
        id: "shop-to-office",
        title: "Shop floor to office",
        date: "2020–2021",
        medium: "Warren James · Beacon Comms · Bespoke Composite Doors",
        label:
          "Store assistant over Christmas 2020, then admin assistant roles through 2021. Then, in October 2021, the first coding bootcamp.",
        icon: Briefcase,
      },
    ],
  },
  {
    id: "bootcamps",
    coach: "B",
    title: "The Bootcamps",
    years: "2021–2024",
    intro: [
      "Two bootcamps in six months, then a Level 4 apprenticeship: three months of training, three months on the job at HESA and Jisc, on repeat until January 2024.",
      "Further along you'll find the early practice pieces, including the oldest surviving code in the collection. Please don't tap the glass.",
    ],
    outcome: "APPRENTICE DEVELOPER",
    board: { time: "2021", destination: "THE BOOTCAMPS", status: "DEPARTED" },
    passing: { place: "Rome", when: "April 2026", landmark: "rome" },
    wall: "#1d4639",
    kind: "gallery",
    exhibits: [
      {
        id: "heroworx",
        title: "Digital Skills Bootcamp",
        date: "October 2021",
        medium: "Heroworx",
        label:
          "A first look at the tech industry, and a first taste of C#, Python, HTML and CSS.",
        icon: Lightbulb,
      },
      {
        id: "small-tools",
        title: "Two small tools",
        date: "January 2022",
        medium: "HTML, CSS, JavaScript",
        label:
          "The oldest surviving code in the collection: an absence calculator that works out what staff absences cost a company, and a random number generator for any range.",
        icon: Calculator,
        links: [
          { label: "Absence calculator", href: "https://absencecalc.netlify.app/" },
          {
            label: "Number generator",
            href: "https://bethsrandomnumbergenerator.netlify.app/",
          },
        ],
        more: [
          "The absence calculator's code is on GitHub as absencecalc, and the number generator's as randomnumbergenerator.",
        ],
      },
      {
        id: "picnic-hamper",
        title: "Picnic Hamper",
        date: "January 2022",
        medium: "HTML, CSS, JavaScript",
        label: "A website for a new startup based in Bolton.",
        icon: ShoppingBasket,
        links: [live("https://picnichamper.netlify.app/"), code("picnichamper")],
      },
      {
        id: "fiftieth",
        title: "50th Birthday Calendar",
        date: "February 2022",
        medium: "HTML, CSS, JavaScript",
        label:
          "Made as a 50th birthday present: a calendar that drops clues about what the year has in store.",
        icon: CalendarHeart,
        links: [live("https://50thbdaycalendar.netlify.app/"), code("50thbday")],
      },
      {
        id: "hangman",
        title: "Hangman",
        date: "February 2022",
        medium: "jQuery, JavaScript, a dictionary API",
        label:
          "The classic game, with its words pulled from a dictionary API. An early lesson in waiting for data that hasn't arrived yet.",
        icon: Gamepad2,
        star: true,
        links: [live("https://bethshangman.netlify.app/"), code("hangman")],
      },
      {
        id: "doggo-pals",
        title: "Doggo Pals",
        date: "April 2022 · CodeNation Bootcamp",
        medium: "HTML, CSS, JavaScript",
        label:
          "A website for a doggy daycare, designed and built on the CodeNation bootcamp.",
        icon: Dog,
        links: [
          live("https://bethashcroft.github.io/WebsiteProjectCN/"),
          code("WebsiteProjectCN"),
        ],
      },
      {
        id: "northcoders",
        title: "Software Developer Apprenticeship",
        date: "June 2022 – January 2024",
        medium: "Level 4 · Northcoders, with HESA and Jisc",
        label:
          "A year and a half of switching between training and real work: C#, SQL, Python, JavaScript, Jest, xUnit and the Agile way of working.",
        icon: Award,
      },
    ],
  },
  {
    id: "backend-era",
    coach: "C",
    title: "The Backend Era",
    years: "2022–2026",
    intro: [
      "Nearly four years as a software developer at HESA and Jisc, in a multi-domain Agile squad working on the data that follows graduates from university into their careers. I left in February 2026 to see Europe.",
      "Yes, the ticket at the bottom of your screen is a graduate record. It felt only fair to track one.",
    ],
    outcome: "DEVELOPER AT JISC",
    board: { time: "2022", destination: "THE BACKEND ERA", status: "DEPARTED" },
    passing: { place: "Split", when: "May 2026", landmark: "split" },
    wall: "#1c2b52",
    kind: "gallery",
    exhibits: [
      {
        id: "daily-check",
        title: "The daily check email",
        date: "HESA and Jisc",
        medium: "C#, SQL",
        label:
          "A morning email that checks the data is behaving: contact details deleted on time under data protection rules, and any graduate who asks to be removed flagged straight away.",
        icon: MailCheck,
        star: true,
      },
      {
        id: "audit-table",
        title: "The audit record table",
        date: "HESA and Jisc",
        medium: "SQL",
        label:
          "Logs every time anyone downloads a file from the portal, so there's always an answer to “who had this, and when?”",
        icon: ClipboardList,
      },
      {
        id: "squad",
        title: "Life in the squad",
        date: "2022–2026",
        medium: "Agile, Scrum, Azure DevOps",
        label:
          "Stand-ups, sprints and reviews in a multi-domain squad, working solo or pair programming.",
        icon: Users,
      },
      {
        id: "toolkit",
        title: "The everyday kit",
        date: "2022–2026",
        medium: "C#, .NET, SQL Server, xUnit, Git, Visual Studio",
        label: "The tools of the trade, with the tests written in xUnit.",
        icon: Wrench,
      },
    ],
  },
  {
    id: "on-the-road",
    coach: "D",
    title: "Built on the Road",
    years: "2026",
    intro: [
      "In 2026 I went travelling around Europe and taught myself the other half of the stack along the way.",
      "Most of this carriage was built between cities, in React and TypeScript.",
    ],
    outcome: "SELF-TAUGHT IN REACT",
    board: { time: "2026", destination: "BUILT ON THE ROAD", status: "ON TIME" },
    passing: { place: "Home", when: "June–August 2026", landmark: "wigan" },
    wall: "#1b4a55",
    kind: "gallery",
    exhibits: [
      {
        id: "joke-generator",
        title: "Joke Generator",
        date: "March 2026 · Lisbon",
        medium: "React, TypeScript, Vite, a free jokes API",
        label:
          "The first React app of the year. Small, but everything after it started here.",
        icon: Laugh,
        star: true,
        links: [live("https://bethsjokegenerator.netlify.app/"), code("joke-generator")],
      },
      {
        id: "chat-bot",
        title: "Chat Bot",
        date: "March–August 2026",
        medium: "React, TypeScript, Gemini API, Vite",
        label: "A chatbot powered by Gemini 2.5 Flash Lite.",
        icon: Bot,
        star: true,
        links: [live("https://bethsaichatbot.netlify.app/"), code("chat-bot")],
      },
      {
        id: "mental-health",
        title: "Mental Health Check-In",
        date: "March 2026 · Lisbon",
        medium: "React, TypeScript, Recharts, Vite",
        label:
          "A daily mood tracker that charts how you've been feeling, so patterns are easier to spot and look after.",
        icon: HeartPulse,
        star: true,
        links: [
          live("https://mentalhealthcheckin.netlify.app/"),
          code("mentalhealthcheckin"),
        ],
      },
      {
        id: "skinroutine",
        title: "SkinRoutine",
        date: "May–June 2026",
        medium: "React, TypeScript, Vite, Supabase",
        label:
          "A skincare diary: log morning and evening routines, track products and ingredients, and get recommendations for your skin type.",
        icon: Droplets,
        star: true,
        links: [live("https://skinroutinediary.netlify.app/"), code("skinroutine-app")],
      },
      {
        id: "this-train",
        title: "This train",
        date: "June–August 2026",
        medium: "Next.js, TypeScript, Tailwind CSS",
        label:
          "The thing you're standing in. Free to run, with every animation written by hand.",
        icon: TrainFront,
        links: [code("portfolio")],
      },
    ],
  },
  {
    id: "readers-universe",
    coach: "E",
    title: "The Readers Universe",
    years: "April 2026 – now",
    intro: [
      "My biggest project: a social reading app for people who love real books. Shelves, reviews, genre worlds, live chat, and lending books to readers you trust.",
      "React on the front, .NET in the middle, Postgres underneath, and over 300 commits since I started it in Rome in April. Look up: the planets overhead are its fifteen genre worlds.",
    ],
    outcome: "FULL-STACK DEVELOPER",
    board: { time: "2026", destination: "READERS UNIVERSE", status: "BOARDING" },
    passing: { place: "Bratislava", when: "September 2026", landmark: "bratislava" },
    wall: "#271d4d",
    kind: "dome",
    exhibits: [
      {
        id: "ru-app",
        title: "The app",
        date: "Live at thereadersuniverse.com",
        medium: "React 19, TypeScript, Vite, React Router 7",
        label:
          "Shelves, quarter-star reviews, a barcode scanner, Goodreads import and export, reading goals and a Year in Books. It installs to your phone like an app.",
        icon: BookOpen,
        star: true,
        links: [{ label: "Visit", href: links.readersUniverse }],
        more: [
          "Readers add books by searching, typing an ISBN or scanning the barcode with their phone's camera, using the browser's own barcode reader where there is one and ZXing everywhere else.",
          "Every book is sorted into up to two of fifteen genre worlds using subjects from Open Library and Google Books. Readers can join a world to see what its members are reading and talk about it.",
        ],
      },
      {
        id: "ru-api",
        title: "The API",
        date: "Since April 2026",
        medium: "ASP.NET Core (.NET 10), Entity Framework Core, PostgreSQL on Neon",
        label:
          "Accounts with Google sign-in, rate-limited logins, and background workers that sort books into worlds and send loan reminders.",
        icon: Server,
        more: [
          "The API runs in Docker on Render's free plan, and the database on Neon's. Background jobs only wake the database at the top of each hour, together, so the free allowance lasts the month.",
          "Migrations only run when a setting says so, so a deploy can't quietly change a database that wasn't expecting it.",
          "Tested with xUnit v3 and WebApplicationFactory, with GitHub Actions running the API and front-end suites on every push.",
        ],
      },
      {
        id: "ru-live",
        title: "Live messages",
        date: "Real time",
        medium: "SignalR, Web Push, a background queue",
        label:
          "Messages arrive live and catch up after a dropped connection. Phone notifications go through a queue, so a slow push service never slows the app down.",
        icon: MessagesSquare,
        more: [
          "Browsers can't attach an Authorization header to a WebSocket handshake, so the SignalR client sends its token as a query parameter, and the API only accepts it that way for the chat hub.",
          "If the connection drops, the app keeps retrying while you're signed in. When it's back, the bell, the message counts and any open chat catch up on what they missed.",
        ],
      },
      {
        id: "ru-rankings",
        title: "Fair top tens",
        date: "Genre worlds",
        medium: "C# and a little statistics",
        label:
          "Each world's top 10 counts every book as if it had three extra ratings at the world's average, so one 5-star rating can't beat a pile of 4.8s.",
        icon: Trophy,
      },
      {
        id: "ru-safety",
        title: "Safety first",
        date: "Moderation",
        medium: "Reports, blocks, bans and admin invitations",
        label:
          "Reporting, blocking, banning and a full admin flow, because a social app has to be safe before it can be fun.",
        icon: ShieldCheck,
        more: [
          "One report hides a post until an admin has checked it. Banned readers are signed out everywhere and everything they made is hidden, except loans, so borrowed books can still find their way home.",
        ],
      },
      {
        id: "ru-a11y",
        title: "Built for everyone",
        date: "WCAG 2.2 AA",
        medium: "axe, keyboard-only testing",
        label:
          "Every page checked with axe on phone and desktop, plus a full run using only the keyboard.",
        icon: Accessibility,
      },
    ],
  },
  {
    id: "off-duty",
    coach: "F",
    title: "Off Duty",
    years: "Any time",
    intro: [
      "The sleeper carriage, where the staff keep their things.",
      "When I'm not coding, I'm reading, watching Wigan Athletic or, for six months of 2026, travelling around Europe.",
    ],
    outcome: "BACK FROM EUROPE",
    board: { time: "ANY", destination: "OFF DUTY", status: "ON TIME" },
    passing: { place: "Canary Islands", when: "October–November 2026", landmark: "tenerife" },
    wall: "#46223d",
    kind: "sleeper",
    exhibits: [
      {
        id: "portrait",
        title: "Portrait of the developer",
        date: "c. 2023",
        medium: "Photograph (oil on JPEG)",
        label: "Beth Ashcroft, software developer, on a very green bridge in Budapest.",
        object: "portrait",
      },
      {
        id: "thrillers",
        title: "A thriller, half-read",
        date: "Ongoing",
        medium: "Paperback, spine cracked",
        label: "Mostly thrillers, ideally with a twist I didn't see coming.",
        object: "paperback",
      },
      {
        id: "wigan",
        title: "A blue and white scarf",
        date: "Match days",
        medium: "Wool, well worn",
        label: "A regular at Wigan Athletic matches, in good seasons and bad. Up the Tics!",
        object: "scarf",
      },
      {
        id: "europe",
        title: "A well-folded map of Europe",
        date: "2026",
        medium: "Paper, slightly crumpled",
        label:
          "Lisbon, Rome, Split, Bratislava, Gran Canaria and Tenerife, with a summer at home in the middle. Most of the projects in coach D were built along the way.",
        icon: Map,
      },
    ],
  },
  {
    id: "home-straight",
    coach: "G",
    title: "The Home Straight",
    years: "December 2026",
    intro: [
      "Home from Europe and looking for my next role, so I got building.",
      "Everything in this carriage was built at home in December, in C#.",
    ],
    outcome: "PORTFOLIO READY",
    board: { time: "2026", destination: "HOME STRAIGHT", status: "ARRIVING" },
    passing: { place: "Home", when: "December 2026", landmark: "wigan" },
    wall: "#4a3524",
    kind: "gallery",
    exhibits: [
      {
        id: "bank-feeds",
        title: "Bank Feeds MCP",
        date: "December 2026",
        medium: "C#, .NET 10, PostgreSQL, MCP, Docker",
        label:
          "Messy statements from three made-up banks, cleaned into one Postgres database and served to Claude through an MCP server.",
        icon: Banknote,
        star: true,
        links: [live("https://bethashcroft.github.io/bank-feeds-mcp/"), code("bank-feeds-mcp")],
        more: [
          "Ask Claude if anything's worrying this month and it finds a made-up bakery's cash down 48% in three months, a regular customer who hasn't paid and a first payment of £7,450 to a new supplier.",
          "Every row read is accounted for: loaded, skipped as a duplicate or held back with a reason. The database refuses an import where those don't add up.",
          "The server can only read the database, and any answer with figures says if rows were held back or a month is missing, because Claude will repeat whatever it's told.",
          "More than 300 tests, the database ones against a real Postgres. Claude wrote the code to rules I set, a second Claude reviewed it, and I approved every commit.",
        ],
      },
    ],
  },
  {
    id: "hire-beth",
    coach: "H",
    title: "Hire Beth",
    years: "Now",
    intro: [
      "The dining car, and the end of the line for now.",
      "I'm looking for a permanent developer role. If you'd like me on your team, this is a single ticket, no return.",
    ],
    outcome: "YOUR COMPANY?",
    board: { time: "NOW", destination: "HIRE BETH", status: "YOUR MOVE" },
    passing: { place: "Home", when: "December 2026", landmark: "wigan" },
    wall: "#21402d",
    kind: "dining",
    exhibits: [],
  },
];

export const sectionOf = (carriageId: string) => carriages.findIndex((c) => c.id === carriageId) + 1;

export const coachLabel = (carriage: Pick<Carriage, "coach" | "title">) =>
  `Coach ${carriage.coach}: ${carriage.title}`;

export const platformLandmark: LandmarkId = "wigan";

export const platformOutcome = "TO BE CONFIRMED";

export const callingAt =
  "Calling at Edge Hill University, McDonald's, Wigan Life Museum, Heroworx, CodeNation, Northcoders, HESA and Jisc, Lisbon, Rome, Split, Bratislava, Gran Canaria, Tenerife and the Readers Universe. This train is free to ride.";

export const worlds: {
  name: string;
  colour: string;
  ring?: boolean;
  stripes?: string[];
}[] = [
  { name: "Fantasy", colour: "#a78bfa", ring: true },
  { name: "Science Fiction", colour: "#22d3ee", ring: true },
  { name: "Dystopian", colour: "#a8a29e" },
  { name: "Thriller & Mystery", colour: "#f87171" },
  { name: "Romance", colour: "#f472b6" },
  { name: "Horror", colour: "#fb923c" },
  { name: "Literary Fiction", colour: "#fbbf24" },
  { name: "Historical Fiction", colour: "#d4a373" },
  { name: "Contemporary Fiction", colour: "#34d399" },
  { name: "Young Adult", colour: "#a3e635", ring: true },
  { name: "Non-fiction", colour: "#60a5fa" },
  { name: "Classics", colour: "#e9c46a", ring: true },
  { name: "Poetry", colour: "#cbd5e1" },
  { name: "Mythology", colour: "#b5c99a" },
  {
    name: "LGBTQ+",
    colour: "#c084fc",
    stripes: ["#e40303", "#ff8c00", "#ffed00", "#008026", "#004cff", "#732982"],
  },
];
