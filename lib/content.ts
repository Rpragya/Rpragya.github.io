export const profile = {
  name: "Pragya Rai",
  email: "pragyarai.work@gmail.com",
  github: "https://github.com/Rpragya",
  linkedin: "https://www.linkedin.com/in/pragya-rai-5096a21b1/",
  resume: "/Pragya-Rai-Resume.docx",
};

export const projects = [
  {
    name: "GoTravel",
    category: "Travel & discovery",
    description: "A little less planning. A lot more exploring.",
    detail: "An end-to-end travel booking experience, from finding the right flight and hotel to keeping every itinerary in one place.",
    features: ["Flight & hotel search with smart filters", "Multi-step booking & itinerary management", "Django REST APIs for search, pricing & bookings"],
    stack: ["React", "Django REST", "PostgreSQL"],
    image: "/images/gotravel.webp",
    imageAlt: "GoTravel Tuscany travel interface design, with destination imagery and flight search",
    imageNote: "Interface design preview",
    live: "https://go-travel-jet.vercel.app",
    github: "https://github.com/Rpragya/go_travel",
  },
  {
    name: "Blurb Books",
    category: "Books & discovery",
    description: "A world between the covers.",
    detail: "A library discovery experience that makes finding your next read feel as inviting as stepping into a beautiful reading room.",
    features: ["Book discovery & real-time search", "Browse the collection by genre", "Book previews & personal bookshelf"],
    stack: ["React", "TypeScript", "Vite"],
    image: "/images/blurb-books.webp",
    imageAlt: "Actual Blurb Books homepage showing a gothic reading room, book search and genre discovery",
    imageNote: "Homepage screenshot",
    live: "https://blurb-books.vercel.app",
    github: "https://github.com/Rpragya/Blurb-Books",
  },
];

export const skillGroups = [
  { label: "Interface & interaction", skills: ["React", "Next.js", "JavaScript", "Tailwind CSS", "Redux", "Phaser.js", "Three.js"] },
  { label: "APIs & data", skills: ["Python", "Django", "Django REST", "PostgreSQL", "SQL"] },
  { label: "Tools & workflow", skills: ["Git", "Docker", "Figma", "Postman", "GenAI", "Agile"] },
];
