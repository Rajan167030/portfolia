export const links = {
  contactEmail: "rajan.jha114430@gmail.com",
  sourceCode: "https://github.com/Rajan167030",
};

export const navLinks = [
  {
    id: 1,
    name: "Home",
    href: "#",
  },
  {
    id: 2,
    name: "About",
    href: "#about",
  },
  {
    id: 3,
    name: "Work",
    href: "#work",
  },
  {
    id: 4,
    name: "Contact",
    href: "#contact",
  },
] as const;

export const clientReviews = [
  {
    id: 1,
    name: "Ankit Sharma",
    position: "Co-Founder at Event INFO",
    img: "/assets/review1.png",
    review:
      "Rajan's full-stack expertise was instrumental in building our event discovery platform from the ground up. His ability to architect scalable solutions with Next.js and Docker is remarkable. A truly dedicated developer and co-founder.",
  },
  {
    id: 2,
    name: "Priya Mehta",
    position: "Product Lead at NeuroTitan",
    img: "/assets/review2.png",
    review:
      "Working with Rajan on NeuroTitan was an incredible experience. He single-handedly delivered features end-to-end — from UI design to backend APIs — and grew our platform to 200+ active users. His SEO work significantly boosted our visibility.",
  },
  {
    id: 3,
    name: "Vikram Patel",
    position: "Enterprise Client at ZeroCarbon",
    img: "/assets/review3.png",
    review:
      "Rajan built our B2B carbon credit platform with exceptional technical skill. The PostgreSQL schema design and Supabase integration were flawless. His understanding of both business needs and engineering is outstanding.",
  },
  {
    id: 4,
    name: "Sneha Gupta",
    position: "Hackathon Organizer at Devnovate",
    img: "/assets/review4.png",
    review:
      "Rajan led the technical development for our national hackathon platform with great efficiency. His problem-solving skills and ability to deliver under tight deadlines made the event a massive success. Highly recommend him.",
  },
] as const;

export const myProjects = [
  {
    title: "FoundersConnect - Startup Networking Platform",
    desc: "A production-grade MERN stack platform deployed on a custom domain with 76+ deployments, featuring role-based dashboards for Builders, Founders, and Investors with stateless JWT authentication and secure media uploads.",
    subdesc:
      "Built with React 18, Node.js, Express.js, MongoDB, JWT, Cloudinary, Tailwind CSS, and Vite. Features dynamic event scheduling with custom ticketing, calendar API integration, and an Email Automation Engine.",
    href: "https://github.com/Rajan167030/Foundersconnect",
    texture: "/textures/project/project1.mp4",
    logo: "/assets/project-logo1.png",
    logoStyle: {
      backgroundColor: "#2A1816",
      border: "0.2px solid #36201D",
      boxShadow: "0px 0px 60px 0px #AA3C304D",
    },
    spotlight: "/assets/spotlight1.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
      { id: 3, name: "TypeScript", path: "/assets/typescript.png" },
      { id: 4, name: "Framer Motion", path: "/assets/framer.png" },
    ],
  },
  {
    title: "AssignMe - AI Document Generator",
    desc: "An open-source web app that converts digital text into customizable handwritten-style documents with 30+ font styles, custom font generation from user handwriting samples, and PDF/image export. Achieved 17 GitHub stars and 22 forks.",
    subdesc:
      "Built with HTML, CSS, JavaScript, Python, Google Gemini API, Docker, and Node.js. Maintained deployment on Render with Docker Compose stack.",
    href: "https://github.com/Rajan167030/asignme",
    texture: "/textures/project/project2.mp4",
    logo: "/assets/project-logo2.png",
    logoStyle: {
      backgroundColor: "#13202F",
      border: "0.2px solid #17293E",
      boxShadow: "0px 0px 60px 0px #2F6DB54D",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
      { id: 3, name: "TypeScript", path: "/assets/typescript.png" },
    ],
  },
  {
    title: "CulinaryAI - AI-Powered Meal Planner",
    desc: "An AI-powered meal planning app that generates personalized recipes from user-provided ingredients and health profiles using Firebase Genkit for LLM orchestration. Type-safe full-stack application with optimized SSR.",
    subdesc:
      "Built with Next.js App Router, TypeScript, Tailwind CSS, Firebase Genkit, and deployed on Vercel with responsive mobile-first UI.",
    href: "https://github.com/Rajan167030/CulinaryAI",
    texture: "/textures/project/project3.mp4",
    logo: "/assets/project-logo3.png",
    logoStyle: {
      backgroundColor: "#60f5a1",
      background: "linear-gradient(0deg, #60F5A150, #60F5A150), linear-gradient(180deg, rgba(255, 255, 255, 0.9) 0%, rgba(208, 213, 221, 0.8) 100%)",
      border: "0.2px solid rgba(208, 213, 221, 1)",
      boxShadow: "0px 0px 60px 0px rgba(35, 131, 96, 0.3)",
    },
    spotlight: "/assets/spotlight3.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
      { id: 3, name: "TypeScript", path: "/assets/typescript.png" },
    ],
  },
  {
    title: "ZeroCarbon - B2B Carbon Credit Platform",
    desc: "A full-stack B2B carbon credit offset platform for enterprises. Architected and built from scratch to production with PostgreSQL database schema design, Supabase auth and storage integration, and cloud infrastructure deployment.",
    subdesc:
      "Built with Next.js, TypeScript, PostgreSQL, and Supabase. Features SEO-optimised frontend driving organic traffic and enterprise client acquisition.",
    href: "https://github.com/ZeroCarbonTech/ZeroCarbon",
    texture: "/textures/project/project4.mp4",
    logo: "/assets/project-logo4.png",
    logoStyle: {
      backgroundColor: "#0E1F38",
      border: "0.2px solid #0E2D58",
      boxShadow: "0px 0px 60px 0px #2F67B64D",
    },
    spotlight: "/assets/spotlight4.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/typescript.png" },
      { id: 3, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
    ],
  },
  {
    title: "Event INFO - Event Discovery Platform",
    desc: "An event discovery and sponsorship platform connecting students with university fests, hackathons, and meetups across college ecosystems in India. Aggregates live event listings, sponsorship pipelines, and engagement tools.",
    subdesc:
      "Built with Next.js, Express.js, and Docker. Fosters community connections by providing university organizers with comprehensive event management and sponsorship tools.",
    href: "https://github.com/Rajan167030/Event-INFO",
    texture: "/textures/project/project5.mp4",
    logo: "/assets/project-logo5.png",
    logoStyle: {
      backgroundColor: "#1C1A43",
      border: "0.2px solid #252262",
      boxShadow: "0px 0px 60px 0px #635BFF4D",
    },
    spotlight: "/assets/spotlight5.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
      { id: 3, name: "TypeScript", path: "/assets/typescript.png" },
    ],
  },
  {
    title: "NeuroTitan - Scalable Web Platform",
    desc: "Led development of a full-stack web platform serving 200+ active users with high availability, full SEO optimization, UI designs, and backend integrations.",
    subdesc:
      "Built with React.js, Node.js, MongoDB. Focuses on performance, real-time data sync, and high user retention rates.",
    href: "https://github.com/Rajan167030/NeuroTitan",
    texture: "/textures/project/project1.mp4",
    logo: "/assets/project-logo1.png",
    logoStyle: {
      backgroundColor: "#1C1A3F",
      border: "0.2px solid #2C2C64",
      boxShadow: "0px 0px 60px 0px #3F51B54D",
    },
    spotlight: "/assets/spotlight1.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TypeScript", path: "/assets/typescript.png" },
      { id: 3, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
    ],
  },
  {
    title: "Devnovate - Hackathon Management Platform",
    desc: "A national hackathon platform managing student registrations, project submissions, and judging pipelines seamlessly.",
    subdesc:
      "Built with React.js, Node.js, and Tailwind CSS. Empowered seamless community interaction and evaluation features for judges.",
    href: "https://github.com/Rajan167030/Devnovate",
    texture: "/textures/project/project2.mp4",
    logo: "/assets/project-logo2.png",
    logoStyle: {
      backgroundColor: "#2E1A47",
      border: "0.2px solid #3F2C5C",
      boxShadow: "0px 0px 60px 0px #8E24AA4D",
    },
    spotlight: "/assets/spotlight2.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
      { id: 3, name: "TypeScript", path: "/assets/typescript.png" },
    ],
  },
  {
    title: "EmoSense - Real-Time Facial Emotion Recognizer",
    desc: "An intelligent web app using face-api.js to detect and classify facial expressions in real time directly inside the browser.",
    subdesc:
      "Built with HTML, CSS, JavaScript, and face-api.js library. Optimized for quick inference speeds and highly responsive visual outputs.",
    href: "https://github.com/Rajan167030/EmoSense",
    texture: "/textures/project/project3.mp4",
    logo: "/assets/project-logo3.png",
    logoStyle: {
      backgroundColor: "#1B3A24",
      border: "0.2px solid #285536",
      boxShadow: "0px 0px 60px 0px #2E7D324D",
    },
    spotlight: "/assets/spotlight3.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
      { id: 3, name: "TypeScript", path: "/assets/typescript.png" },
    ],
  },
  {
    title: "AI ChatGPT Clone",
    desc: "Full-stack AI Chat Clone using Google Gemini API to retrieve query and image responses, featuring sleek UI, authentication, and security gates.",
    subdesc:
      "Built with React, Node.js, Express, and Gemini API. Optimized for rich conversational flows and rapid streaming outputs.",
    href: "https://github.com/Rajan167030/ai-chatgpt-clone",
    texture: "/textures/project/project4.mp4",
    logo: "/assets/project-logo4.png",
    logoStyle: {
      backgroundColor: "#2E3B4E",
      border: "0.2px solid #3F4D62",
      boxShadow: "0px 0px 60px 0px #1E88E54D",
    },
    spotlight: "/assets/spotlight4.png",
    tags: [
      { id: 1, name: "React.js", path: "/assets/react.svg" },
      { id: 2, name: "TailwindCSS", path: "/assets/tailwindcss.png" },
      { id: 3, name: "TypeScript", path: "/assets/typescript.png" },
    ],
  },
] as const;

export const workExperiences = [
  {
    id: 1,
    name: "ZeroCarbon",
    pos: "Co-Founder & Lead Developer",
    duration: "2025 - Present",
    title:
      "Architected and built a full-stack B2B carbon credit platform from scratch to production using Next.js and TypeScript. Designed PostgreSQL database schema, integrated Supabase for auth and storage, and managed end-to-end product roadmap.",
    animation: "victory",
    link: "https://zerocarbon.org.in",
  },
  {
    id: 2,
    name: "Devnovate",
    pos: "Software Engineer",
    duration: "2025 - 2026",
    title:
      "Led technical development for a national hackathon platform managing registrations, team submissions, scoring criteria, and real-time updates for participants.",
    animation: "salute",
    link: "https://devnovate.co",
  },
  {
    id: 3,
    name: "NeuroTitan",
    pos: "Lead Developer",
    duration: "2024 - 2025",
    title:
      "Led development of a full-stack web platform serving 200+ active users with high availability. Implemented SEO best practices improving search rankings, and delivered features end-to-end from UI design to backend APIs.",
    animation: "clapping",
    link: "https://neurotitan.in",
  },
  {
    id: 4,
    name: "Event INFO",
    pos: "Co-Founder",
    duration: "2024 - Present",
    title:
      "Co-founded an event discovery and sponsorship platform connecting students with university fests, hackathons, and meetups. Built with Next.js, Express.js, and Docker to foster community connections across college ecosystems in India.",
    animation: "salute",
    link: "https://eventinfo.co.in",
  },
] as const;

export const socialLinks = [
  {
    name: "GitHub",
    icon: "/assets/github.svg",
    url: "https://github.com/Rajan167030",
  },
  {
    name: "LinkedIn",
    icon: "/assets/twitter.svg",
    url: "https://linkedin.com/in/rajanjha",
  },
  {
    name: "Instagram",
    icon: "/assets/instagram.svg",
    url: "https://instagram.com",
  },
] as const;
