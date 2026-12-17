export const personal = {
  name: "Wahad Ahmed",
  initials: "WA",
  role: "Backend & Full-Stack Developer",
  headline: "Backend & Full-Stack Developer",
  intro:
    "Backend Developer & Team Lead at AT Soft Solutions, based in Lahore. I build REST APIs and web applications with Node.js, NestJS, TypeScript, React and Next.js.",
  photo: "/portrait-clean.jpg",
  company: "AT Soft Solutions",
  university: "University of Lahore (UOL), Lahore",
  location: "Lahore, Pakistan",
  email: "ahmed.wahad49@gmail.com",
  phone: "03320241610",
  bio: "I'm a backend-focused full-stack developer from Lahore, Pakistan. I currently lead backend development at AT Soft Solutions while completing my Computer Science degree at the University of Lahore. I like turning complex requirements into clear APIs, sensible data models and maintainable code, then shipping polished React and Next.js interfaces on top of them.",
  github: "https://github.com/mwa902",
  linkedin: "https://pk.linkedin.com/in/wahad-ahmed-916696294?trk=people-guest_people_search-card",
  instagram: "https://www.instagram.com/wwahaaaad",
};

export const services = [
  {
    icon: "server",
    title: "Backend & APIs",
    text: "Scalable REST APIs, authentication, validation and background logic with NestJS, Express and TypeScript.",
  },
  {
    icon: "layers",
    title: "Full-Stack Web Apps",
    text: "End-to-end products with Next.js and React, from database schema to responsive, accessible UI.",
  },
  {
    icon: "users",
    title: "Team Leadership",
    text: "Guiding developers, reviewing code and keeping delivery predictable as a backend team lead.",
  },
];

export const skillGroups = [
  {
    title: "Backend",
    icon: "server",
    blurb: "APIs, auth and business logic",
    primary: true,
    items: ["Node.js", "NestJS", "Express.js", "TypeScript", "REST APIs", "GraphQL", "Prisma", "Zod"],
  },
  {
    title: "Databases",
    icon: "database",
    blurb: "Modelling and querying data",
    primary: true,
    items: ["PostgreSQL", "MongoDB", "SQL", "Supabase"],
  },
  {
    title: "Frontend",
    icon: "layout",
    blurb: "Fast, accessible interfaces",
    primary: false,
    items: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "Zustand", "React Query", "Shadcn/ui"],
  },
  {
    title: "DevOps & Tooling",
    icon: "wrench",
    blurb: "Shipping and testing with confidence",
    primary: false,
    items: ["Docker", "Git / GitHub", "CI/CD", "Linux", "Vercel", "AWS S3", "Jest", "Vitest"],
  },
];

export const projects = [
  {
    id: 9,
    title: "PlayDex — Sports Event Operations Platform",
    description:
      "A platform for managing sports venues, events and bookings. Includes venue discovery by sport and location, a booking pipeline, role-based access for super admins and admins, and a live operations dashboard.",
    tech: ["Next.js", "Google Maps", "Role-Based Access", "Vercel"],
    github: "https://github.com/mwa902",
    live: "https://playdex-official.vercel.app/",
    featured: true,
    category: "Full Stack",
    color: "#3b82f6",
  },
  {
    id: 1,
    title: "Drive Vitals — Marketing Site",
    description:
      "A modern, high-performance marketing website for Drive Vitals. Built with Next.js and Tailwind CSS featuring smooth animations, responsive design, and optimised SEO to drive conversions.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
    github: "https://github.com/wahad-ahmed",
    live: "https://drive-vitals-marketing-site-72fb.vercel.app/",
    featured: false,
    category: "Frontend",
    color: "#00e5ff",
  },
  {
    id: 2,
    title: "Full-Stack E-Commerce",
    description:
      "A production-ready e-commerce platform with product listings, cart management, Stripe payments, admin dashboard, and real-time inventory tracking.",
    tech: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Tailwind CSS"],
    github: "https://github.com/wahad-ahmed",
    live: "#",
    featured: false,
    category: "Full Stack",
    color: "#7c3aed",
  },
  {
    id: 3,
    title: "Real-time Chat App",
    description:
      "End-to-end encrypted real-time chat application with rooms, direct messages, file sharing, emoji reactions, and online presence indicators.",
    tech: ["Next.js", "Socket.io", "Redis", "MongoDB", "JWT Auth"],
    github: "https://github.com/wahad-ahmed",
    live: "#",
    featured: false,
    category: "Full Stack",
    color: "#10b981",
  },
  {
    id: 4,
    title: "Project Management Tool",
    description:
      "A drag-and-drop project management app with real-time collaboration, task assignment, progress tracking, and team chat inspired by Trello.",
    tech: ["React", "Node.js", "Socket.io", "PostgreSQL", "Redux"],
    github: "https://github.com/wahad-ahmed",
    live: "#",
    featured: false,
    category: "Full Stack",
    color: "#f59e0b",
  },
  {
    id: 5,
    title: "Developer Blog CMS",
    description:
      "A headless CMS-powered developer blog with MDX support, syntax highlighting, SEO optimisation, and a custom admin panel.",
    tech: ["Next.js", "MDX", "Prisma", "SQLite", "Tailwind CSS"],
    github: "https://github.com/wahad-ahmed",
    live: "#",
    featured: false,
    category: "Frontend",
    color: "#ec4899",
  },
  {
    id: 6,
    title: "AI Resume Builder",
    description:
      "An AI-powered resume builder that generates tailored resumes using GPT-4, supports multiple templates, PDF export, and ATS scoring.",
    tech: ["Next.js", "OpenAI API", "PDFKit", "Tailwind CSS", "Prisma"],
    github: "https://github.com/wahad-ahmed",
    live: "#",
    featured: false,
    category: "AI / Full Stack",
    color: "#6366f1",
  },
  {
    id: 7,
    title: "UOLRank",
    description:
      "A student platform for University of Lahore students to find teachers, read anonymous reviews, and share ratings. Uses Supabase for authentication and data management.",
    tech: ["Next.js", "TypeScript", "Supabase", "Vercel"],
    github: "https://github.com/abidi1abbas/uolrank",
    live: "https://uolrank.vercel.app/",
    featured: true,
    category: "Full Stack",
    color: "#10b981",
  },
  {
    id: 8,
    title: "Learning Management System",
    description:
      "A learning management platform with student registration, course and assignment workflows, submissions, fee management, and an admin dashboard.",
    tech: ["HTML", "CSS", "JavaScript", "SQL"],
    github: "https://github.com/mwa902/Learning-Management-system-",
    live: "https://learning-management-system-9scn.vercel.app/Signup/signup.html",
    featured: true,
    category: "Full Stack",
    color: "#f59e0b",
  },
];

export const experiences = [
  {
    role: "Backend Developer & Team Lead",
    organization: "AT Soft Solutions",
    period: "October 2026 - Present",
    location: "Lahore, Pakistan",
    type: "Experience",
    description:
      "Leading backend development and guiding the team to build reliable, scalable server-side applications and APIs.",
    highlights: ["Backend Development", "Team Leadership", "APIs"],
    website: "https://www.atsoftsolutions.com/",
  },
  {
    role: "NestJS Developer",
    organization: "HubexTech",
    period: "July 2026 - September 2026",
    location: "Lahore, Pakistan",
    type: "Experience",
    description:
      "Developed scalable backend services and REST APIs using NestJS, TypeScript, and modern database technologies.",
    highlights: ["NestJS", "TypeScript", "REST APIs"],
  },
  {
    role: "MERN Stack Developer",
    organization: "BiafoTech",
    period: "April 2026 - July 2026",
    location: "Lahore, Pakistan",
    type: "Experience",
    description:
      "Built full-stack web applications using MongoDB, Express.js, React, and Node.js with responsive interfaces and RESTful APIs.",
    highlights: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
    role: "Bachelor's Studies",
    organization: "University of Lahore (UOL)",
    period: "Current",
    location: "Lahore, Pakistan",
    type: "Education",
    description:
      "Studying computer science while developing practical software skills through real-world web applications and collaborative projects.",
    highlights: ["Computer Science", "Software Development"],
  },
];
