import type { ProjectData, SiteProfileData } from "./types";

export const DEFAULT_SITE_PROFILE: SiteProfileData = {
  brandName: "LIONTECH",
  brandLogo: "/liontech-logo.jpg",
  brandSubtitle: "Insights for the Digital Age",
  defaultTheme: "dark",
  availabilityText: "Available for Work",
  heroGreeting: "Kuldeep Dabas",
  heroRole: "Full-Stack Developer",
  heroTagline:
    "Building resilient full-stack applications, scalable APIs, and high-precision interfaces from database schema to pixel.",
  heroTechStack: [
    "Next.js",
    "React.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "PostgreSQL",
    "SQLite",
    "Prisma ORM",
    "Tailwind CSS",
    "Git",
    "GitHub",
    "Postman",
    "VS Code",
  ],
  heroVideoUrl: "",
  heroPrimaryCta: "Get in Touch",
  heroSecondaryCta: "Selected Work",
  resumeUrl: "",
  resumeLinks: [],
  locationBadge: "Based in New Delhi, IN / UTC+5:30",
  versionBadge: "v2.0.0",
  bentoStats: [
    { value: "1+ Yrs Prod", label: "Production Experience" },
    { value: "9+ Live Apps", label: "Deployed & Scaling" },
  ],

  aboutHeading: "Engineering Background",
  aboutSubtitle:
    "Combining clean UI craft with dependable full-stack data architecture.",
  introTitle: "Full-Stack Craft & System Thinking",
  introBody:
    "<p>I&apos;m a Full-Stack Developer focused on building fast, reliable, and visually disciplined web products. My core workflow spans <strong>Next.js, React.js, TypeScript, Node.js, MongoDB, and Tailwind CSS</strong>.</p><p>Whether structuring REST APIs and database models or refining interactive client components, I prioritize maintainable architecture and seamless end-user performance.</p>",
  expertiseTitle: "End-to-End Product Delivery",
  expertiseBody:
    "<p>I manage complete product lifecycles — from data modeling, authentication, and API design to responsive frontend systems and production deployment.</p>",
  expertisePoints: [
    "Full-stack Next.js App Router & REST API architecture",
    "MongoDB schema design, aggregation & CMS pipelines",
    "Component-driven UI systems with Tailwind CSS",
    "Responsive, accessible & high-FPS micro-interactions",
    "Production optimization & clean TypeScript tooling",
  ],
  profileImage: "/img2.webp",

  experiences: [
    {
      role: "Frontend & Web Developer",
      company: "Kesya International Pvt. Ltd.",
      duration: "1 Year",
      summary:
        "Designed, engineered, and maintained production web applications and commercial storefronts, partnering closely with design and backend teams to ship fast, responsive experiences.",
      highlights: [
        "Engineered reusable React & Next.js component libraries",
        "Translated complex UI/UX specifications into clean Tailwind CSS interfaces",
        "Improved page responsiveness, Core Web Vitals, and mobile usability",
        "Delivered multiple real-world production web platforms",
      ],
    },
  ],

  qualifications: [
    {
      title: "Full Stack Web Development",
      year: "2024",
      institution: "Jeetech Academy",
      location: "A1-106, First Floor, Sector 6A, Rohini, New Delhi – 110085",
    },
    {
      title: "B.Tech in Computer Science",
      year: "2024",
      institution: "PDM University",
      location: "Sector 3A, Bahadurgarh, Haryana – 124507",
    },
    {
      title: "Diploma in Mechanical Engineering",
      year: "2021",
      institution: "Chhotu Ram Rural Institute of Technology (CRRIT)",
      location: "Kanjhawala, Near Ghevra Metro Station, Delhi – 110081",
    },
    {
      title: "12th (NIOS Board)",
      year: "2021",
      institution: "National Institute of Open Schooling (NIOS)",
      location: "Sector 62, Noida, Uttar Pradesh – 201010",
    },
    {
      title: "10th (CBSE Board)",
      year: "2019",
      institution: "Tulips International Sr. Sec. School",
      location: "Bhawana Road, Puth Khurd, Delhi – 110039",
    },
  ],

  personalDetails: [
    { label: "Name", value: "Kuldeep Dabas" },
    { label: "Role", value: "Full-Stack Developer" },
    { label: "Experience", value: "1+ Year Production" },
    { label: "Previous Company", value: "Kesya International Pvt. Ltd." },
    { label: "Primary Stack", value: "Next.js, Node.js, MongoDB, TS" },
    { label: "Location", value: "New Delhi, India" },
  ],

  skillsHeading: "Architecture & Tech Stack",
  skillsSubtitle:
    "Production-tested technologies across frontend interfaces, backend APIs, and data persistence.",
  skillCategories: [
    "Full-Stack",
    "Frontend & UI",
    "Backend",
    "Database",
    "Language",
    "Design",
    "DevOps",
  ],
  skills: [
    { name: "Next.js (App Router)", percentage: 95, category: "Full-Stack" },
    { name: "Tailwind CSS", percentage: 100, category: "Frontend & UI" },
    { name: "React.js", percentage: 90, category: "Frontend & UI" },
    { name: "TypeScript / JavaScript", percentage: 88, category: "Language" },
    { name: "Node.js & REST APIs", percentage: 85, category: "Backend" },
    { name: "MongoDB & Mongoose", percentage: 86, category: "Database" },
    { name: "HTML5 & CSS3", percentage: 94, category: "Frontend & UI" },
    { name: "Responsive Architecture", percentage: 100, category: "Design" },
    { name: "UI/UX Systems", percentage: 88, category: "Design" },
    { name: "Bootstrap", percentage: 85, category: "Frontend & UI" },
  ],

  portfolioHeading: "Selected Systems & Projects",
  portfolioSubtitle:
    "Production platforms, full-stack web apps, and commercial interfaces engineered for speed and clarity.",

  sliderHeading: "Recent Project Showcase",
  sliderSubtitle:
    "Live interface previews and page overviews — hover any slide to inspect details or jump straight to its case study.",
  projectSlider: [],

  contactHeading: "Let's Build Something Resilient",
  contactSubheading:
    "Open to full-stack engineering roles, SaaS product builds, and modern web architecture.",
  email: "hemudabas22@gmail.com",
  phone: "+91 9958209646",
  location: "Bawana, New Delhi - 110039",
  footerBio:
    "Full-Stack Developer crafting resilient web platforms, clean APIs, and precision user interfaces.",
  socialLinks: [
    { platform: "GitHub", url: "https://github.com" },
    { platform: "LinkedIn", url: "https://linkedin.com" },
    { platform: "Twitter", url: "https://twitter.com" },
  ],
  copyrightName: "Kuldeep Dabas",
};

export const DEFAULT_PROJECTS: ProjectData[] = [
  {
    title: "InfyVault",
    slug: "infyvault",
    shortDescription:
      "Modern financial and digital asset management web platform with streamlined onboarding and responsive dashboard layouts.",
    content:
      "<h2>Overview</h2><p>InfyVault was built with a focus on clarity, fast navigation, and trust-first interface design across desktop and mobile viewports.</p><h3>Key Highlights</h3><ul><li>Clean component architecture with responsive grid layouts</li><li>Accessible typography and structured information hierarchy</li><li>Optimized assets and fast initial load times</li></ul>",
    coverImage: "/1.png",
    galleryImages: [],
    liveUrl: "https://infyvault.com/",
    githubUrl: "",
    techStack: ["Next.js", "React.js", "Tailwind CSS"],
    category: "Web Platform",
    featured: true,
    published: true,
    order: 1,
  },
  {
    title: "DabasDev Blogs",
    slug: "dabasdev-blogs",
    shortDescription:
      "Personal developer publishing platform featuring structured articles, rich reading experience, and clean editorial layout.",
    content:
      "<h2>Overview</h2><p>DabasDev Blogs is a minimal, reader-first technical blog designed for effortless legibility and smooth routing.</p><h3>Key Highlights</h3><ul><li>Editorial typography tuned for long-form technical reading</li><li>Responsive card layouts and fast Next.js navigation</li><li>Clean dark/light contrast system</li></ul>",
    coverImage: "/2.png",
    galleryImages: [],
    liveUrl: "https://dabas-dev-blogs.vercel.app/",
    githubUrl: "",
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    category: "Editorial",
    featured: true,
    published: true,
    order: 2,
  },
  {
    title: "JioResume",
    slug: "jioresume",
    shortDescription:
      "Interactive resume builder web application helping candidates craft structured, ATS-friendly resumes effortlessly.",
    content:
      "<h2>Overview</h2><p>JioResume streamlines the resume creation workflow with live section editing and structured templates.</p><h3>Key Highlights</h3><ul><li>Intuitive multi-section builder UI</li><li>Clean print-ready formatting and layout alignment</li><li>Mobile-friendly editing experience</li></ul>",
    coverImage: "/3.png",
    galleryImages: [],
    liveUrl: "https://jioresume.com/",
    githubUrl: "",
    techStack: ["React.js", "Next.js", "Tailwind CSS"],
    category: "Web App",
    featured: true,
    published: true,
    order: 3,
  },
  {
    title: "Kesya Mart",
    slug: "kesya-mart",
    shortDescription:
      "Commercial marketplace storefront built with structured product grids, category filtering, and responsive checkout flows.",
    content:
      "<h2>Overview</h2><p>Developed during tenure at Kesya International Pvt. Ltd., focusing on clean product discovery and responsive storefront components.</p>",
    coverImage: "/7.png",
    galleryImages: [],
    liveUrl: "https://www.kesyamart.com/",
    githubUrl: "",
    techStack: ["React.js", "Next.js", "Tailwind CSS"],
    category: "E-Commerce",
    featured: true,
    published: true,
    order: 4,
  },
  {
    title: "Sone Ki Duniya",
    slug: "sone-ki-duniya",
    shortDescription:
      "E-commerce showcase and digital storefront designed for high visual clarity and smooth product browsing.",
    content:
      "<h2>Overview</h2><p>Built a responsive digital storefront emphasizing clean product presentation and straightforward customer journeys.</p>",
    coverImage: "/4.png",
    galleryImages: [],
    liveUrl: "https://worlddigitalagency.in/sonekiduniya/",
    githubUrl: "",
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    category: "Business",
    featured: false,
    published: true,
    order: 5,
  },
  {
    title: "Shivam Motors",
    slug: "shivam-motors",
    shortDescription:
      "Automotive dealership and service showcase website with vehicle listings and responsive lead capture.",
    content:
      "<h2>Overview</h2><p>Responsive web presence for Shivam Motors featuring clear vehicle categories, service details, and mobile-first navigation.</p>",
    coverImage: "/5.png",
    galleryImages: [],
    liveUrl: "https://www.worlddigitalagency.in/shivammotors/",
    githubUrl: "",
    techStack: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS"],
    category: "Business",
    featured: false,
    published: true,
    order: 6,
  },
  {
    title: "Just Chill Spa",
    slug: "just-chill-spa",
    shortDescription:
      "Wellness and spa service website crafted with calm visual pacing, service menus, and appointment inquiries.",
    content:
      "<h2>Overview</h2><p>Designed a serene, responsive service website highlighting wellness packages and seamless contact flows.</p>",
    coverImage: "/6.png",
    galleryImages: [],
    liveUrl: "https://worlddigitalagency.in/justchillspa/",
    githubUrl: "",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    category: "Business",
    featured: false,
    published: true,
    order: 7,
  },
  {
    title: "Multi Solutions India",
    slug: "multi-solutions-india",
    shortDescription:
      "Corporate services website presenting multi-domain business solutions with clean layout architecture.",
    content:
      "<h2>Overview</h2><p>Corporate web interface structured for clear service discovery, credibility, and fast mobile access.</p>",
    coverImage: "/8.png",
    galleryImages: [],
    liveUrl: "https://www.multisolutionsindia.com/",
    githubUrl: "",
    techStack: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    category: "Business",
    featured: false,
    published: true,
    order: 8,
  },
  {
    title: "Kavya Packer & Mover",
    slug: "kavya-packer-mover",
    shortDescription:
      "Logistics and relocation service platform with clear service breakdowns and instant quote request sections.",
    content:
      "<h2>Overview</h2><p>Built a conversion-focused relocation website with clean service cards and responsive contact sections.</p>",
    coverImage: "/9.png",
    galleryImages: [],
    liveUrl: "https://www.kavyapackermover.com/",
    githubUrl: "",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    category: "Business",
    featured: false,
    published: true,
    order: 9,
  },
];
