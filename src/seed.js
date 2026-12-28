import { connectDB, disconnectDB } from "./config/db.js";
import { SiteContent } from "./models/SiteContent.js";
import { Project } from "./models/Project.js";
import { Service } from "./models/Service.js";
import { WhyWorkWithMe } from "./models/WhyWorkWithMe.js";
import { Blog } from "./models/Blog.js";
import { Skill } from "./models/Skill.js";

const realSiteContent = {
  singletonKey: "site_content",
  hero: {
    headline: "TARIF HASAN SAMIN",
    subtitle:
      "I build modern, responsive, and scalable web applications using React, Next.js, Node.js, and MongoDB. Focused on clean code, intuitive user experiences, and turning ideas into reliable, production-ready solutions.",
    ctaPrimary: "Hire Me",
    ctaSecondary: "Download Resume",
  },
  aboutCard: {
    name: "TARIF HASAN SAMIN",
    role: "Full-Stack Developer",
    degree: "B.Sc. in Computer Science & Engineering",
    years: "2024 - 2028",
    avatarUrl: "/images/profile.jpg",
  },
  sectionHeaders: {
    services: {
      title: "My Services",
      subtitle:
        "End-to-end engineering services tailored for modern web applications.",
    },
    projects: {
      title: "Featured Projects",
      subtitle:
        "Selected full-stack web applications showcasing clean architecture, responsive UI, and production-ready engineering.",
    },
    whyWorkWithMe: {
      title: "Why Work With Me",
      subtitle: "Built to impress. Engineered to last.",
    },
    blogs: {
      title: "Featured Blogs",
      subtitle:
        "Insights on frontend engineering, modern frameworks, and crafting polished user experiences.",
    },
    contact: {
      title: "Contact Me",
      subtitle:
        "Feel free to reach out for collaborations, freelance opportunities, or just to say hello.",
    },
  },
  whyLeft: {
    headline: "Built to impress. Engineered to last.",
    subtitle:
      "I build digital products that look premium, perform smoothly, and stay maintainable — so your idea ships with confidence.",
    badges: [
      { title: "Full-Stack", subtitle: "Frontend to Database" },
      { title: "AI-Ready", subtitle: "LLM & API Integration" },
      { title: "Responsive", subtitle: "Mobile-First UI" },
      { title: "Production", subtitle: "Deployed & Tested" },
    ],
  },
  contact: {
    bio: "Feel free to reach out for collaborations, freelance opportunities, or just to say hello. I’m always open to discussing new ideas and meaningful projects.",
    email: "samin990bd@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/tarif-hasan-samin/",
    githubUrl: "https://github.com/Samincode01",
    whatsappNumber: "+8801788209907",
  },
};

const realServices = [
  {
    title: "Frontend & UI Engineering",
    description:
      "I craft fast, responsive, and intuitive interfaces using React, Next.js, and Tailwind CSS with a strong focus on clean UX and accessibility.",
    icon: "monitor",
    order: 1,
  },
  {
    title: "Full-Stack Development",
    description:
      "I build scalable, end-to-end web applications with secure authentication, REST APIs, and modern databases engineered for real-world workflows.",
    icon: "code",
    order: 2,
  },
  {
    title: "AI Feature Integration",
    description:
      "I integrate LLM APIs, intelligent insights, and automated workflows into web platforms to deliver practical, AI-powered user experiences.",
    icon: "sparkles",
    order: 3,
  },
];

const realWhyWorkWithMe = [
  {
    title: "Clean, Scalable Architecture",
    description:
      "Maintainable codebases, modular APIs, and consistent patterns built to scale cleanly as features grow.",
    icon: "code",
    order: 1,
  },
  {
    title: "End-to-End Ownership",
    description:
      "From responsive interfaces and state management to database modeling, secure auth, and production deployment.",
    icon: "layers",
    order: 2,
  },
  {
    title: "Performance-First Builds",
    description:
      "Lean, efficient applications prioritizing fast load times, optimized queries, and a smooth user experience.",
    icon: "speed",
    order: 3,
  },
  {
    title: "Clear, Reliable Delivery",
    description:
      "Transparent communication, structured Git workflows, and on-time shipping focused on real product outcomes.",
    icon: "handshake",
    order: 4,
  },
];

const realProjects = [
  {
    title: "EduNexus - School Management System",
    description:
      "A comprehensive school management platform featuring role-based dashboards, academic management, attendance tracking, and AI-powered teacher insights.",
    thumbnail: "/images/project_images/edunexus.png",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Prisma",
      "BetterAuth",
      "AI Integration",
    ],
    category: "Full Stack Web Application",
    liveUrl: "https://school-management-system-psi-ten.vercel.app",
    githubUrl:
      "https://github.com/JubairAhammedJubu/school-management-system",
    details:
      "EduNexus is a comprehensive school management platform designed to simplify academic administration and improve communication between administrators, teachers, and students. Built with Next.js, TypeScript, Node.js, Express.js, Prisma, and BetterAuth, the platform provides role-based dashboards and tools for managing attendance, assignments, examinations, results, and notices. It also includes AI-powered teacher-side insights that analyze attendance, results, and assignment data through visualizations and summaries.\n\nI contributed to secure authentication and role-based access control, the student dashboard, navigation components, notices, assignments, attendance data fixes, examinations, and results. I also worked on AI-powered teacher insights and data visualizations. The platform was collaboratively developed by our team, Byte Code Breakers, and our team achieved 2nd place in the Programming Hero Endgame Final Project Presentation.",
    isFeatured: true,
    order: 1,
  },
  {
    title: "FitVerse - Fitness Management SaaS",
    description:
      "A full-stack fitness management platform featuring role-based dashboards, trainer booking, memberships, and a community forum.",
    thumbnail: "/images/project_images/project-2.png",
    techStack: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "JWT",
    ],
    category: "Full Stack Web Application",
    liveUrl: "https://fitverse-client.vercel.app/",
    githubUrl: "https://github.com/Samincode01/fitverse-client",
    details:
      "FitVerse is a modern fitness management SaaS application built with the MERN stack. It provides separate experiences for members, trainers, and administrators through secure role-based authentication. Members can browse trainers, book available slots, purchase memberships, and participate in community discussions. Trainers manage schedules and clients, while administrators oversee users, trainers, memberships, and platform activities through a dedicated dashboard.",
    isFeatured: true,
    order: 2,
  },
  {
    title: "DriveFleet - Car Rental Platform",
    description:
      "A full-stack car rental platform with secure authentication, vehicle management, booking system, and responsive dashboards.",
    thumbnail: "/images/project_images/project-1.png",
    techStack: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "JWT",
    ],
    category: "Full Stack Web Application",
    liveUrl: "https://drivefleet-client-eight-sooty.vercel.app/",
    githubUrl: "https://github.com/Samincode01/drivefleet-client",
    details:
      "DriveFleet is a responsive car rental platform that allows users to browse available vehicles, reserve cars, and manage bookings. Administrators can add, update, and manage vehicles while monitoring reservations through a dedicated dashboard. The application emphasizes clean UI, secure authentication, and scalable backend architecture using the MERN stack.",
    isFeatured: true,
    order: 3,
  },
  {
    title: "TechBazaar - Electronics E-Commerce",
    description:
      "A full-stack e-commerce platform for buying and selling electronics with authentication, shopping cart, and admin management.",
    thumbnail: "/images/project_images/project-3.png",
    techStack: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "JWT",
    ],
    category: "Full Stack E-Commerce",
    liveUrl: "https://techbazaar-rosy.vercel.app",
    githubUrl: "https://github.com/Samincode01/techbazaar-client",
    details:
      "TechBazaar is a modern e-commerce platform built with the MERN stack. Users can browse electronic products, search by category, manage shopping carts, and place orders through a responsive interface. Administrators have access to dashboards for managing products, users, and orders, providing a complete online shopping solution with secure authentication and RESTful APIs.",
    isFeatured: false,
    order: 4,
  },
];

const realBlogs = [
  {
    title: "Mastering the Next.js App Router in 2026",
    slug: "mastering-nextjs-app-router",
    coverImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "A practical guide to building scalable App Router projects with clean route structure, server components, and performance-first patterns.",
    content: [
      "The Next.js App Router has matured into the default way to build modern React applications. Understanding how layouts, server components, and streaming work together is essential for shipping fast, maintainable products.",
      "Start by keeping route segments intentional. Group related pages under clear folders, co-locate loading and error UI, and avoid oversized client boundaries. Push data fetching as close to the server as possible so the browser only hydrates interactive pieces.",
      "Performance is not an afterthought. Use next/image for media, prefer static generation where content is stable, and keep client components small. When you do need interactivity, isolate it behind clear component boundaries.",
      "Finally, treat metadata and accessibility as first-class features. Strong titles, descriptions, and semantic HTML improve both SEO and user experience across every device.",
    ].join("\n\n"),
    tags: ["Next.js", "App Router", "React", "Performance"],
    isPublished: true,
    createdAt: new Date("2026-03-12T00:00:00.000Z"),
  },
  {
    title: "Clean React Component Patterns That Scale",
    slug: "react-component-patterns",
    coverImage:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Learn reusable component patterns that keep UI consistent, reduce duplication, and make large React codebases easier to maintain.",
    content: [
      "Reusable components are the foundation of a healthy React codebase. The goal is not abstraction for its own sake, but clear ownership of UI responsibilities.",
      "Prefer composition over configuration. Small presentational pieces combined into feature components are easier to test and redesign than monolithic files packed with conditionals.",
      "Keep state local until it truly needs to be shared. Unnecessary context and prop drilling both create complexity. Lift state only when multiple siblings genuinely depend on the same source of truth.",
      "Establish naming and folder conventions early. Consistent patterns help every contributor understand where UI, hooks, and data helpers belong without guessing.",
    ].join("\n\n"),
    tags: ["React", "Architecture", "UI", "Best Practices"],
    isPublished: true,
    createdAt: new Date("2026-02-28T00:00:00.000Z"),
  },
  {
    title: "UI/UX Details Developers Often Miss",
    slug: "ui-ux-details-developers-miss",
    coverImage:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Spacing, hierarchy, and micro-interactions quietly decide whether an interface feels polished or unfinished. Here is what to watch for.",
    content: [
      "Pixel-perfect engineering is not only about matching a design file. It is about preserving visual rhythm: spacing systems, type scale, and alignment that users feel even when they cannot explain them.",
      "Hover and focus states communicate affordance. Buttons, cards, and links should respond clearly without becoming noisy. Subtle motion often feels more premium than dramatic animation.",
      "Contrast and readability matter on every breakpoint. Dark themes especially need careful gray values so body text remains comfortable to read for longer sessions.",
      "Before shipping, review the interface on mobile, tablet, and desktop. Many UX regressions appear only when layout constraints change.",
    ].join("\n\n"),
    tags: ["UI/UX", "Design", "Frontend", "Accessibility"],
    isPublished: true,
    createdAt: new Date("2026-02-10T00:00:00.000Z"),
  },
  {
    title: "JavaScript Essentials for Modern Web Apps",
    slug: "javascript-essentials-for-modern-apps",
    coverImage:
      "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Strengthen your fundamentals with async patterns, immutable data habits, and cleaner module design for production-ready JavaScript.",
    content: [
      "Modern frameworks change quickly, but strong JavaScript fundamentals remain constant. Clear async handling, predictable data flow, and thoughtful module boundaries still separate fragile apps from reliable ones.",
      "Prefer explicit error handling around promises and fetch calls. Users should never be left with silent failures or empty screens when a request fails.",
      "Immutability makes UI updates easier to reason about. Treat state transitions as new values rather than hidden mutations whenever possible.",
      "Invest in readable naming and small pure helpers. Future you—and your teammates—will move faster when every function has an obvious job.",
    ].join("\n\n"),
    tags: ["JavaScript", "Fundamentals", "Web Development"],
    isPublished: true,
    createdAt: new Date("2026-01-22T00:00:00.000Z"),
  },
  {
    title: "Building Responsive Layouts with Tailwind CSS",
    slug: "building-responsive-layouts-with-tailwind",
    coverImage:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "Create elegant responsive interfaces faster with utility-first CSS while keeping design tokens and spacing systems consistent.",
    content: [
      "Tailwind accelerates layout work when you treat it as a design system, not a shortcut for random class lists. Define spacing, color, and typography scales and stick to them.",
      "Mobile-first breakpoints keep cascading decisions simple. Start with a strong single-column experience, then layer tablet and desktop enhancements.",
      "Avoid oversized class strings by extracting repeated patterns into reusable components. Consistency beats one-off styling every time.",
      "Pair Tailwind with semantic HTML so accessibility and SEO remain intact while the visual layer stays flexible.",
    ].join("\n\n"),
    tags: ["Tailwind CSS", "Responsive Design", "CSS"],
    isPublished: true,
    createdAt: new Date("2026-01-08T00:00:00.000Z"),
  },
  {
    title: "Programming Habits Every Frontend Engineer Needs",
    slug: "programming-habits-for-frontend-engineers",
    coverImage:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    excerpt:
      "From code reviews to deliberate practice, these habits help frontend engineers ship higher-quality work with more confidence.",
    content: [
      "Great frontend work compounds through habits. Reading code carefully, writing smaller pull requests, and validating UI across devices all reduce expensive late-stage fixes.",
      "Make accessibility checks part of your definition of done. Keyboard navigation, labels, and contrast are product quality—not optional polish.",
      "Document decisions briefly. A short note about why a pattern was chosen saves hours of rediscovery later.",
      "Keep learning in public and in practice: rebuild small interfaces, study strong portfolios, and refine your own component library over time.",
    ].join("\n\n"),
    tags: ["Programming", "Career", "Frontend"],
    isPublished: true,
    createdAt: new Date("2025-12-18T00:00:00.000Z"),
  },
];

const realSkills = [
  // Frontend
  { name: "HTML5", percentage: 97, category: "Frontend", icon: "html5", order: 1 },
  { name: "CSS3", percentage: 92, category: "Frontend", icon: "css3", order: 2 },
  { name: "JavaScript", percentage: 89, category: "Frontend", icon: "javascript", order: 3 },
  { name: "React", percentage: 88, category: "Frontend", icon: "react", order: 4 },
  { name: "Next.js", percentage: 88, category: "Frontend", icon: "nextjs", order: 5 },
  { name: "Tailwind CSS", percentage: 87, category: "Frontend", icon: "tailwind", order: 6 },
  // Backend
  { name: "Node.js", percentage: 89, category: "Backend", icon: "nodejs", order: 7 },
  { name: "Express.js", percentage: 88, category: "Backend", icon: "express", order: 8 },
  { name: "Python", percentage: 86, category: "Backend", icon: "python", order: 9 },
  // Database
  { name: "MongoDB", percentage: 88, category: "Database", icon: "mongodb", order: 10 },
  { name: "MySQL", percentage: 87, category: "Database", icon: "mysql", order: 11 },
  { name: "PostgreSQL", percentage: 86, category: "Database", icon: "postgresql", order: 12 },
  // Tools
  { name: "Git", percentage: 90, category: "Tools", icon: "git", order: 13 },
  { name: "Figma", percentage: 88, category: "Tools", icon: "figma", order: 14 },
  { name: "VS Code", percentage: 87, category: "Tools", icon: "vscode", order: 15 },
  { name: "Postman", percentage: 86, category: "Tools", icon: "postman", order: 16 },
];

async function replaceCollection(Model, label, data, isSingle = false) {
  const { deletedCount } = await Model.deleteMany({});
  if (isSingle) {
    await Model.create(data);
    console.log(
      `[seed] ${label}: cleared ${deletedCount} old doc(s), created singleton document.`
    );
  } else {
    await Model.insertMany(data);
    console.log(
      `[seed] ${label}: cleared ${deletedCount} old doc(s), inserted ${data.length} document(s).`
    );
  }
}

async function runSeed() {
  try {
    await connectDB();

    // Clear and seed ONLY the Skill collection — leave SiteContent, Service,
    // WhyWorkWithMe, Project, Blog, and auth collections (user, account, session) untouched.
    await replaceCollection(Skill, "Skill", realSkills);

    console.log("Skill seed completed successfully.");
  } catch (err) {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
}

runSeed();
