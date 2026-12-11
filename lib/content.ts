export const profile = {
  name: "Pragya Rai",
  role: "Software Engineer",
  email: "pragyarai.work@gmail.com",
  github: "https://github.com/Rpragya",
  linkedin: "https://www.linkedin.com/in/pragya-rai-5096a21b1/",
  resume: "/Pragya-Rai-Resume.docx",
  intro: "I build customer-facing web products, internal business software, and interactive experiences for mobile apps.",
};

export type Project = {
  slug: string; name: string; kind: string; category: string;
  summary: string; description: string; stack: string[];
  image?: string; imageAlt?: string; imageWidth?: number; imageHeight?: number;
  previewNote: string; contribution: { title: string; text: string }[];
  decision: { title: string; text: string }; outcome: string;
  live?: string; github?: string; flow?: string[];
};

export const projects: Project[] = [
  {
    slug: "gotravel", name: "GoTravel", kind: "Personal project", category: "Travel, thoughtfully connected",
    summary: "From the first search to the final itinerary.",
    description: "A full stack travel booking application connecting flight and hotel discovery, multi-filter results, booking and itinerary management in one experience.",
    stack: ["React", "TypeScript", "Django REST", "PostgreSQL"],
    image: "/images/gotravel-hd.webp", imageAlt: "Original full-colour GoTravel Tuscany interface design, with flight search and destination cards", imageWidth: 1672, imageHeight: 941,
    previewNote: "Original interface design · full colour",
    contribution: [
      { title: "Frontend", text: "Built the React search and booking interfaces, with filters for price, rating and duration, a multi-step booking flow, and user itinerary management." },
      { title: "Backend", text: "Built the Django REST backend powering search, booking and pricing endpoints, consumed by the frontend for availability updates." },
    ],
    decision: { title: "Load the journey in stages", text: "The frontend keeps the landing page eager and loads results, checkout and trip-management routes on demand with React lazy and Suspense. This keeps the initial route focused while preserving a connected booking journey." },
    outcome: "A complete search-to-itinerary flow across a React interface and a Django REST backend.",
    live: "https://go-travel-jet.vercel.app/", github: "https://github.com/Rpragya/go_travel",
  },
  {
    slug: "blurb-books", name: "Blurb Books", kind: "Personal project", category: "A library, within reach",
    summary: "Find a story. Find its place on the shelf.",
    description: "A library discovery and circulation frontend with a public kiosk, a member area and a librarian workspace. Built with React and Vite, with an in-browser mock API for the demo.",
    stack: ["React", "JavaScript", "Vite", "TanStack Query"],
    image: "/images/blurb-books-hd.webp", imageAlt: "Actual Blurb Books full-colour homepage screenshot: gothic library, book search, genres and book recommendations", imageWidth: 1366, imageHeight: 2010,
    previewNote: "Actual homepage screenshot · full colour",
    contribution: [
      { title: "Discovery experience", text: "Built book search, genre browsing, previews, shelf location and a saved bookshelf, connecting discovery to the physical library." },
      { title: "Application architecture", text: "Organized circulation rules separately from views and used a mock API adapter for the kiosk, member area and staff workspace. Sign-in and staff roles are simulated in this demo." },
    ],
    decision: { title: "Make search state shareable", text: "Search text, filters, sorting and open previews live in the URL. Visitors can open a book and return to the same results, share a search, and use the browser’s Back button without losing context." },
    outcome: "A connected library demo covering discovery, book location and circulation, with a clear boundary between interface state and business rules.",
    live: "https://blurb-books.vercel.app/", github: "https://github.com/Rpragya/Blurb-Books",
  },
  {
    slug: "map", name: "MAP", kind: "Mirana Innovations", category: "Software behind the factory",
    summary: "A factory workflow, connected end to end.",
    description: "Mirana’s internal factory software. My work connected a Next.js interface, Django REST workflows and PostgreSQL data to reduce manual scheduling effort.",
    stack: ["Next.js", "Python", "Django REST", "PostgreSQL"],
    previewNote: "Sanitized architecture illustration · no production data",
    flow: ["Next.js interface", "Django REST API", "PostgreSQL", "Updated schedule"],
    contribution: [
      { title: "Frontend contribution", text: "Built responsive workflow interfaces, reusable components, form validation and asynchronous API states for the factory-management module." },
      { title: "Backend contribution", text: "Developed the Django REST workflow module and integrated PostgreSQL-backed data with the Next.js frontend." },
    ],
    decision: { title: "Keep workflow rules behind the API", text: "The UI collects user input and presents workflow status; the Django REST layer handles the workflow and persists its data in PostgreSQL. This makes the frontend and backend responsibilities explicit. The diagram is a simplified explanation of that boundary, not a production schema." },
    outcome: "Approximately 30% less manual scheduling effort, as reported in my résumé.",
  },
  {
    slug: "mirana-app", name: "Mirana App", kind: "Mirana Innovations", category: "Small screens. Real interaction.",
    summary: "Browser-built games, inside a mobile app.",
    description: "Interactive Phaser experiences delivered inside Mirana’s mobile app through WebView. My work covered controls, mission logic and gameplay telemetry.",
    stack: ["Phaser", "JavaScript", "WebView", "Telemetry"],
    previewNote: "Sanitized gameplay flow · no proprietary screens or event payloads",
    flow: ["Player controls", "Phaser mission state", "Gameplay events", "WebView / mobile app"],
    contribution: [
      { title: "Interaction & mission logic", text: "Built interactive browser games and worked on controls and mission progression for the mobile app experience." },
      { title: "Integration & telemetry", text: "Worked on the WebView integration and gameplay telemetry connecting browser interactions to the surrounding mobile experience. Only generalized flow labels are shown here." },
    ],
    decision: { title: "Run the game in a WebView", text: "Phaser keeps the gameplay in the browser runtime while WebView hosts it inside the mobile app. This separates game interactions from the app shell and gives controls, mission state and gameplay events a clear integration boundary." },
    outcome: "Built 4+ Phaser browser games, contributing to approximately 20% higher in-app engagement, as reported in my résumé.",
  },
];

export const notebook = [
  {
    id: "map", label: "MAP", title: "One workflow. Both sides of the stack.",
    intro: "A factory scheduling workflow, from a user’s action to a persisted update.",
    flow: [
      { label: "Next.js", title: "Prepare a schedule", detail: "The interface collects workflow input and shows validation, pending and error states." },
      { label: "Django REST", title: "Process the request", detail: "The API handles the workflow and coordinates the persisted update." },
      { label: "PostgreSQL", title: "Save & return", detail: "Workflow data is stored and the result returns to the interface." },
    ],
    contributions: projects[2].contribution,
    decision: "UI → API → data → UI. A simplified architecture view, with internal identifiers and production data omitted.",
    metrics: [{ value: "~30%", label: "less manual scheduling effort" }],
    caseSlug: "map",
  },
  {
    id: "mirana-app", label: "Mirana App", title: "From a player’s input to a mission’s outcome.",
    intro: "Phaser gameplay inside a mobile WebView, with explicit interaction and event boundaries.",
    flow: [
      { label: "Controls", title: "Read player input", detail: "Translate touch or supported controls into in-game actions." },
      { label: "Mission logic", title: "Update game state", detail: "Coordinate objectives, progression and the mission outcome." },
      { label: "Telemetry", title: "Record gameplay events", detail: "Connect gameplay signals to the surrounding mobile experience." },
    ],
    contributions: projects[3].contribution,
    decision: "Sanitized interaction flow. No proprietary game screens, event names, payloads or production analytics are exposed.",
    metrics: [{ value: "4+", label: "interactive browser games" }, { value: "~20%", label: "higher in-app engagement" }],
    caseSlug: "mirana-app",
  },
  {
    id: "websites", label: "Websites & E-commerce", title: "Interfaces that feel better because they work better.",
    intro: "Responsive storefronts, reusable components and measured improvements across React and Next.js.",
    flow: [
      { label: "Design", title: "Translate Figma to UI", detail: "Build responsive, mobile-first e-commerce interfaces." },
      { label: "Components", title: "Reuse the foundations", detail: "Manage shared components and state with Hooks, Context and Redux." },
      { label: "Performance", title: "Measure & refine", detail: "Migrate modules to Next.js and tune component rendering." },
    ],
    contributions: [
      { title: "UI engineering", text: "Converted Figma designs into production-ready React and Next.js storefront interfaces, including reusable components and asynchronous API interactions." },
      { title: "Performance & collaboration", text: "Migrated application modules to Next.js and reduced unnecessary re-renders with component restructuring, useMemo and useCallback. Collaborated in Agile delivery with enterprise clients including Mahindra." },
    ],
    decision: "Performance figures below are reported in my résumé. This panel describes my contribution without displaying internal product data.",
    metrics: [{ value: "20–25%", label: "faster page loads" }, { value: "~40%", label: "fewer unnecessary re-renders" }],
    caseSlug: null,
  },
];

export const skillGroups = [
  { label: "Frontend", skills: ["React", "Next.js", "TypeScript"], description: "Responsive interfaces, reusable components and clear asynchronous states.", evidence: [{ label: "GoTravel", href: "/work/gotravel/" }, { label: "Storefront work", href: "/#experience" }] },
  { label: "Backend & Data", skills: ["Python", "Django REST", "PostgreSQL"], description: "Connect workflow interfaces to API behavior and persistent data.", evidence: [{ label: "MAP architecture", href: "/work/map/" }] },
  { label: "Interactive Systems", skills: ["Phaser", "WebView", "Telemetry"], description: "Controls, mission logic and gameplay events inside a mobile experience.", evidence: [{ label: "Mirana App", href: "/work/mirana-app/" }] },
  { label: "Tooling", skills: ["Git", "Docker", "Postman"], description: "Version control, local development, API inspection and debugging.", evidence: [{ label: "Development workflows", href: "/#development-workflow" }, { label: "Source on GitHub", href: profile.github }] },
];
