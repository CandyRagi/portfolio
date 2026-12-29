export const links = {
  email: "ansh_tiwari@sfu.ca",
  github: "https://github.com/CandyRagi",
  linkedin: "https://www.linkedin.com/in/ansh-tiwari0/",
  resume: "/Ansh_Resume.pdf",
};

export const job = {
  title: "Mobile Software Engineering Intern",
  company: "Rivian and Volkswagen Group Technologies",
  place: "Vancouver, BC",
  dates: "Fall 2026 to Spring 2027",
  lead: "I owned Holiday Mode in the Rivian app on both iOS and Android. I connected each app to live vehicle signals and changed the backend signals behind them. It reached customers in December 2026.",
  work: [
    {
      name: "New features",
      text: "Building the Android side of two customer-facing features that haven’t launched yet, one from a backend contract and one from a proto spec.",
    },
    {
      name: "Migration",
      text: "Converting XML screens to Jetpack Compose and helping move the app from Navigation 2 to Navigation 3, with reusable Claude skills I wrote to support the work.",
    },
    {
      name: "Team",
      text: "Hosting scrum meetings, and working with the backend and vehicle teams to fix bugs and ship features.",
    },
  ],
};

type ProjectLink = { label: string; href: string };

export type App = {
  name: string;
  year: string;
  icon: string;
  summary: string;
  detail: string;
  stack: string;
  links: ProjectLink[];
};

export const apps: App[] = [
  {
    name: "Kataru",
    year: "2025",
    icon: "/images/apps/kataru.png",
    summary: "An audiobook player for Android.",
    detail:
      "I got tired of clunky audiobook apps, so I wrote one. It scans a folder for your books, remembers your place in each, and keeps playing with the screen locked. You can control it from a home screen widget.",
    stack: "Kotlin, Jetpack Compose, Media3, Room",
    links: [
      { label: "Website", href: "https://candyragi.github.io/Kataru/" },
      { label: "Code", href: "https://github.com/CandyRagi/Kataru" },
    ],
  },
  {
    name: "Silo",
    year: "2026",
    icon: "/images/apps/silo.png",
    summary: "Your phone as a trackpad, camera and file drop for your PC.",
    detail:
      "An Android app and a Windows app that talk over the local network, with no cloud and no accounts. Files travel over TCP. Discovery, pairing, remote input and camera frames use UDP.",
    stack: "Kotlin, Jetpack Compose, Electron, Node.js",
    links: [
      { label: "Android code", href: "https://github.com/CandyRagi/silo" },
      {
        label: "Windows code",
        href: "https://github.com/CandyRagi/silo-desktop",
      },
    ],
  },
  {
    name: "Tapzz",
    year: "2026",
    icon: "/images/apps/tapzz.png",
    summary: "Share a social profile by tapping two phones together.",
    detail:
      "The other person doesn’t need the app. NFC host card emulation opens your card in their browser. Cards sync through Firebase, and a Wear OS companion lets you share from your wrist.",
    stack: "Kotlin, Jetpack Compose, NFC, Firebase",
    links: [{ label: "Code", href: "https://github.com/CandyRagi/Tapzz" }],
  },
  {
    name: "StudySage",
    year: "2025",
    icon: "/images/apps/studysage.png",
    summary: "A study app with AI summaries, built by a team of five.",
    detail:
      "I designed the interface: more than 30 screens on a custom Material 3 theme, in light and dark. I also built the NFC module that lets two phones swap notes offline.",
    stack: "Kotlin, Jetpack Compose, NFC, Firebase, Gemini",
    links: [
      { label: "Website", href: "https://studysage.vercel.app/" },
      { label: "Code", href: "https://github.com/CandyRagi/StudySage" },
    ],
  },
];

export type OtherProject = {
  name: string;
  summary: string;
  stack: string;
  links: ProjectLink[];
};

export const otherProjects: OtherProject[] = [
  {
    name: "Group chat server",
    summary:
      "A TCP server that relays messages to up to 100 clients in one consistent order, load tested with a fuzzing client.",
    stack: "C, POSIX sockets, pthreads",
    links: [
      { label: "Code", href: "https://github.com/CandyRagi/group-chat-server" },
    ],
  },
  {
    name: "Pipeline simulator",
    summary:
      "A cycle-accurate model of a 2-wide, 5-stage processor that detects structural, control and data hazards.",
    stack: "C++23",
    links: [],
  },
  {
    name: "Unix shell",
    summary:
      "Runs programs in the foreground or background, replays past commands, and handles Ctrl+C without exiting.",
    stack: "C",
    links: [{ label: "Code", href: "https://github.com/CandyRagi/shell-clone" }],
  },
  {
    name: "Rizzervit",
    summary:
      "A booking site for movies, concerts and sports, built with a student team.",
    stack: "Java, Spring Boot, PostgreSQL",
    links: [{ label: "Code", href: "https://github.com/CandyRagi/rizzervit" }],
  },
  {
    name: "UniMan",
    summary:
      "Tracks construction materials across sites and stores, with an assistant that answers questions about stock.",
    stack: "TypeScript, Next.js, Firebase",
    links: [
      { label: "Website", href: "https://oneman-alpha.vercel.app/" },
      { label: "Code", href: "https://github.com/CandyRagi/oneman" },
    ],
  },
  {
    name: "Territory Control",
    summary: "A real-time multiplayer strategy game for a local network.",
    stack: "JavaFX, sockets",
    links: [
      { label: "Video", href: "https://www.youtube.com/watch?v=vuv7Zqasxaw" },
      {
        label: "Code",
        href: "https://github.com/manavbansal1/Team-Box-Conquest",
      },
    ],
  },
  {
    name: "Fam App",
    summary: "A cross-platform music app that connects to Spotify.",
    stack: "React Native, Expo",
    links: [{ label: "Code", href: "https://github.com/CandyRagi/fam-app" }],
  },
];

export const skills = [
  { name: "Languages", items: "Kotlin, Swift, Java, JavaScript, Python, C++, C, SQL" },
  {
    name: "Mobile",
    items:
      "Jetpack Compose, Navigation 3, Room, Kotlin Flow, SwiftUI, SwiftData, AsyncStream",
  },
  {
    name: "Backend and data",
    items: "REST, GraphQL, WebSocket, Firebase, PostgreSQL",
  },
  {
    name: "Tools and practices",
    items:
      "Git, Jira, Docker, Gradle, CI/CD, unit testing, Scrum, MVVM, Clean Architecture",
  },
  {
    name: "Working with AI",
    items:
      "Building Claude skills for repetitive tasks, writing precise technical prompts, reproducing bugs to find root causes, comparing designs before coding",
  },
];
