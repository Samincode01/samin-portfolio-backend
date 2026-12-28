import { connectDB, disconnectDB } from "../config/db.js";
import { Experience } from "../models/Experience.js";
import { Education } from "../models/Education.js";
import { SiteContent } from "../models/SiteContent.js";

const realExperiences = [
  {
    role: "Software Engineer",
    company: "EVU, Inc.",
    duration: "2026 - Present",
    location: "",
    employmentType: "",
    isCurrent: true,
    description: "",
    responsibilities: [
      "Developed full-stack web applications using React.js, Next.js, Node.js, Express.js, and MongoDB.",
      "Built role-based SaaS platforms, e-commerce websites, and booking systems with secure JWT authentication.",
      "Integrated REST APIs, Firebase Authentication, and responsive UI using Tailwind CSS.",
      "Implemented CRUD operations, dashboard functionality, and optimized user experience across desktop and mobile devices.",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    order: 1,
    isVisible: true,
  },
  {
    role: "Full Stack Developer",
    company: "Personal Projects",
    duration: "2023 - Present",
    location: "",
    employmentType: "",
    isCurrent: true,
    description: "",
    responsibilities: [
      "Converted UI designs into responsive, reusable React and Next.js applications.",
      "Created modern interfaces with Tailwind CSS and DaisyUI while maintaining clean component architecture.",
      "Developed full-stack web applications and focused on performance optimization, accessibility, and cross-browser compatibility.",
      "Integrated third-party APIs and implemented interactive user experiences with React Hooks.",
    ],
    technologies: ["React.js", "Next.js", "Tailwind CSS", "DaisyUI"],
    order: 2,
    isVisible: true,
  },
  {
    role: "Software Development Learner",
    company: "Self Learning & Competitive Programming",
    duration: "2022 - Present",
    location: "",
    employmentType: "",
    isCurrent: true,
    description: "",
    responsibilities: [
      "Strengthened problem-solving skills through competitive programming and algorithm practice.",
      "Built multiple real-world projects including FitVerse, DriveFleet, TechBazaar, and KeenKeeper.",
      "Used Git and GitHub for version control, collaboration, and project management.",
      "Continuously explored modern web technologies, best practices, and software development principles.",
    ],
    technologies: ["Git", "GitHub", "Algorithms", "Full-Stack"],
    order: 3,
    isVisible: true,
  },
];

const realEducation = [
  {
    degree: "Bachelor of Science in CSE",
    institute: "Daffodil International University",
    session: "2025 - Present",
    cgpa: "CGPA 3.83 / 4.00",
    location: "",
    isCurrent: true,
    description:
      "Focused on software engineering, web technologies, and modern application development. Building strong foundations in algorithms, databases, and full-stack project work.",
    highlights: [],
    order: 1,
    isVisible: true,
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institute: "Holy Land College, Dinajpur",
    session: "2022 - 2023",
    cgpa: "GPA 5.00 / 5.00",
    location: "Dinajpur",
    isCurrent: false,
    description:
      "Completed higher education with a strong academic record, developing discipline, communication skills, and a growing interest in technology and programming.",
    highlights: [],
    order: 2,
    isVisible: true,
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institute: "Collectorate Public School and College, Thakurgaon",
    session: "2013 - 2021",
    cgpa: "GPA 5.00 / 5.00",
    location: "Thakurgaon",
    isCurrent: false,
    description:
      "Completed secondary education with a strong academic record, developing discipline, communication skills, and a growing interest in technology.",
    highlights: [],
    order: 3,
    isVisible: true,
  },
];

const defaultFooterFields = {
  footerBrandName: "SAMIN",
  footerDescription:
    "Full-stack developer building modern, responsive, and scalable web applications with a focus on clean code and seamless user experiences.",
  footerQuickLinksHeading: "QUICK LINKS",
  footerSocialLinksHeading: "SOCIAL LINKS",
  footerQuickLinks: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Education", href: "/#education" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Blogs", href: "/blogs" },
    { label: "Contact", href: "/#contact" },
  ],
  footerCopyright: "Copyright © {year} by SAMIN | All Rights Reserved.",
};

async function runSeed() {
  try {
    await connectDB();

    // 1. Upsert Experience entries without duplicating on re-run
    let expInserted = 0;
    let expMatched = 0;
    for (const item of realExperiences) {
      const res = await Experience.updateOne(
        { role: item.role, company: item.company },
        { $setOnInsert: item },
        { upsert: true }
      );
      if (res.upsertedCount > 0) expInserted += 1;
      else expMatched += 1;
    }
    const expTotal = await Experience.countDocuments();
    console.log(
      `[Experience] inserted: ${expInserted}, already existed: ${expMatched}, total: ${expTotal}`
    );

    // 2. Upsert Education entries without duplicating on re-run
    let eduInserted = 0;
    let eduMatched = 0;
    for (const item of realEducation) {
      const res = await Education.updateOne(
        { degree: item.degree, institute: item.institute },
        { $setOnInsert: item },
        { upsert: true }
      );
      if (res.upsertedCount > 0) eduInserted += 1;
      else eduMatched += 1;
    }
    const eduTotal = await Education.countDocuments();
    console.log(
      `[Education] inserted: ${eduInserted}, already existed: ${eduMatched}, total: ${eduTotal}`
    );

    // 3. Populate ONLY missing/empty Footer fields on existing SiteContent
    const existingSiteContent = await SiteContent.findOne().lean();
    if (!existingSiteContent) {
      console.log(
        "[SiteContent] No existing SiteContent document found — skipped Footer patch."
      );
    } else {
      const patch = {};
      for (const [key, defaultVal] of Object.entries(defaultFooterFields)) {
        const current = existingSiteContent[key];
        const isEmpty =
          current === undefined ||
          current === null ||
          (typeof current === "string" && current.trim() === "") ||
          (Array.isArray(current) && current.length === 0);

        if (isEmpty) {
          patch[key] = defaultVal;
        }
      }

      const patchedKeys = Object.keys(patch);
      if (patchedKeys.length > 0) {
        await SiteContent.updateOne(
          { _id: existingSiteContent._id },
          { $set: patch }
        );
        console.log(
          `[SiteContent] populated ${patchedKeys.length} missing Footer field(s): ${patchedKeys.join(", ")}`
        );
      } else {
        console.log(
          "[SiteContent] all Footer fields already populated — 0 fields modified."
        );
      }
    }

    console.log("Non-destructive Experience/Education/Footer seed completed.");
  } catch (err) {
    console.error("Seed script failed:", err);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
}

runSeed();
