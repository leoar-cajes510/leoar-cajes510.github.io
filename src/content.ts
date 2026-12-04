export const profile = {
  name: "Leoar P. Cajes Jr.",
  location: "Davao City, Philippines",
  school: "Mapúa Malayan Colleges Mindanao",
  degree: "Bachelor of Science in Computer Science",
  graduation: 2029,
  email: "leoarpcajes510@gmail.com",
  github: "https://github.com/leoar-cajes510",
  languages: ["English", "Filipino", "Cebuano"],

  motto: "Driven by curiosity. Grounded in faith. Built with purpose.",
};
export const socials = [
  { label: "GitHub", url: profile.github },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/leoar-cajes-806852451/",
  },
  { label: "Facebook", url: "https://www.facebook.com/bombaaney510" },
  { label: "Instagram", url: "https://www.instagram.com/leororr510/" },
];
export const skills = [
  {
    title: "Programming foundations",
    items: "C++, Python, HTML, CSS, SQL, MySQL",
  },
  {
    title: "Currently developing",
    items:
      "JavaScript, responsive frontend development, modern web applications, software engineering fundamentals, algorithms and computational problem-solving",
  },
  {
    title: "Project exposure",
    items:
      "Kotlin, Jetpack Compose, Android development workflows, Android SDK, ADB, Room, DataStore, Git, GitHub, Visual Studio Code and AI-assisted development",
  },
  {
    title: "Product and design",
    items:
      "UI/UX design, requirements analysis, product concepts, project planning, user-centered design, interface refinement, quality assurance and iterative development",
  },
];
export const credentials = [
  {
    title: "Intermediate C++ Programming Techniques",
    issuer: "Microsoft",
    date: "March 7, 2026",
    iso: "2026-03-07",
    id: "NVSEQXVN3MRP",
    preview: "assets/credentials/nvseqxvn3mrp.webp",
    thumbnail: "assets/credentials/nvseqxvn3mrp-thumb.webp",
    share: "418a128835ede01d5e71dfed2c61cb70",
  },
  {
    title: "Code Yourself! An Introduction to Programming",
    issuer: "The University of Edinburgh and Universidad ORT Uruguay",
    date: "November 3, 2025",
    iso: "2025-11-03",
    id: "P7JXR9YSF28K",
    preview: "assets/credentials/p7jxr9ysf28k.webp",
    thumbnail: "assets/credentials/p7jxr9ysf28k-thumb.webp",
    share: "3ab0a0746b136d17fd35eb4c0c2c2e88",
  },
  {
    title: "Introduction to Computers and Office Productivity Software",
    issuer: "The Hong Kong University of Science and Technology",
    date: "September 4, 2025",
    iso: "2025-09-04",
    id: "ZRFZZLWOGIIF",
    preview: "assets/credentials/zrfzzlwogiif.webp",
    thumbnail: "assets/credentials/zrfzzlwogiif-thumb.webp",
    share: "5177a754d9d9fd55cb23a58bdd597ef9",
  },
] satisfies Credential[];
export interface Credential {
  title: string;
  issuer: string;
  date: string;
  iso: string;
  id: string;
  share: string;
  preview?: string;
  thumbnail?: string;
}
export interface Screen {
  category: string;
  src: string;
  alt: string;
  title: string;
  appearance: "Light" | "Dark" | "System";
  caption: string;
}
export interface ProjectMedia {
  screens: Screen[];
  trailer?: {
    src: string;
    webm?: string;
    poster: string;
    captions: string;
    description: string;
  };
}
export const skedMedia: ProjectMedia = {
  screens: [
    {
      src: "assets/sked/dashboard.webp",
      title: "Home dashboard",
      category: "Dashboard",
      alt: "Sked home dashboard screen. A populated home screen brings the next class, today’s schedule, an upcoming task, an event and recent notes together.",
      appearance: "Light",
      caption:
        "A populated home screen brings the next class, today’s schedule, an upcoming task, an event and recent notes together.",
    },
    {
      src: "assets/sked/daily.webp",
      title: "Daily schedule",
      category: "Academic Scheduling",
      alt: "Sked daily schedule screen. Browse the active term by day and review class names, course codes, times and session details.",
      appearance: "Light",
      caption:
        "Browse the active term by day and review class names, course codes, times and session details.",
    },
    {
      src: "assets/sked/weekly.webp",
      title: "Weekly schedule",
      category: "Academic Scheduling",
      alt: "Sked weekly schedule screen. See the week at a glance with color-coded classes, course codes and meeting times.",
      appearance: "Light",
      caption:
        "See the week at a glance with color-coded classes, course codes and meeting times.",
    },
    {
      src: "assets/sked/subjects.webp",
      title: "Subject management",
      category: "Academic Management",
      alt: "Sked subject management screen. The active term’s subject list keeps course codes and titles visible, with fictional instructor names in place of personal data.",
      appearance: "Light",
      caption:
        "The active term’s subject list keeps course codes and titles visible, with fictional instructor names in place of personal data.",
    },
    {
      src: "assets/sked/tasks.webp",
      title: "Tasks",
      category: "Productivity",
      alt: "Sked tasks screen. Review upcoming and completed coursework with due dates, priority, subject, status and task controls.",
      appearance: "Light",
      caption:
        "Review upcoming and completed coursework with due dates, priority, subject, status and task controls.",
    },
    {
      src: "assets/sked/events.webp",
      title: "Events calendar",
      category: "Productivity",
      alt: "Sked events calendar screen. Browse the month, move between Calendar and Agenda, and filter the selected date by event type.",
      appearance: "Light",
      caption:
        "Browse the month, move between Calendar and Agenda, and filter the selected date by event type.",
    },
    {
      src: "assets/sked/notes.webp",
      title: "Notes",
      category: "Productivity",
      alt: "Sked notes screen. The Notes screen includes search, list and grid layouts, pinned-note filters and a saved note.",
      appearance: "Light",
      caption:
        "The Notes screen includes search, list and grid layouts, pinned-note filters and a saved note.",
    },
    {
      src: "assets/sked/search-dark.webp",
      title: "Academic search",
      category: "Productivity",
      alt: "Sked academic search screen. Search across subjects, classes, tasks, events and notes from one field.",
      appearance: "Dark",
      caption:
        "Search across subjects, classes, tasks, events and notes from one field.",
    },
    {
      src: "assets/sked/appearance-light.webp",
      title: "Appearance",
      category: "Personalization",
      alt: "Sked appearance screen. The appearance settings show Daylight, Midnight and System options in the app’s light theme.",
      appearance: "Light",
      caption:
        "The appearance settings show Daylight, Midnight and System options in the app’s light theme.",
    },
    {
      src: "assets/sked/appearance-dark.webp",
      title: "Appearance",
      category: "Personalization",
      alt: "Sked appearance screen. The appearance settings show the same Daylight, Midnight and System options in the dark theme.",
      appearance: "Dark",
      caption:
        "The appearance settings show the same Daylight, Midnight and System options in the dark theme.",
    },
  ],
  trailer: {
    src: "assets/sked/sked-trailer.mp4",
    poster: "assets/sked/trailer-poster.webp",
    captions: "assets/sked/trailer.en.vtt",
    description:
      "A 42-second animated showcase built from the same readable, portfolio-ready Sked captures.",
  },
};
export const journey = [
  [
    "September 2025",
    "Computer and office productivity",
    "Completed an introductory course in computers and productivity software.",
  ],
  [
    "November 2025",
    "Programming foundations",
    "Completed Code Yourself! and continued building a foundation in programming.",
  ],
  [
    "March 2026",
    "Intermediate C++",
    "Completed Microsoft’s Intermediate C++ Programming Techniques course on Coursera.",
  ],
  [
    "Current work",
    "From coursework to products",
    "Studying Computer Science, practicing frontend development, building Sked for Android and defining the product concept for Stayora.",
  ],
];
