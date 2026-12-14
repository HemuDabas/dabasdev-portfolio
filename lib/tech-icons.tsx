import type { ReactNode } from "react";
import {
  CheckCircle2,
  Code2,
  Database,
  Mail,
  MonitorSmartphone,
  Palette,
  Server,
  TrendingUp,
} from "lucide-react";
import {
  SiAmazonwebservices,
  SiBootstrap,
  SiCplusplus,
  SiCss3,
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFramer,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiKubernetes,
  SiLaravel,
  SiLinux,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpenai,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSass,
  SiShadcnui,
  SiSocketdotio,
  SiSqlite,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiWordpress,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

export const CORE_HERO_TECH_STACK = [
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
];

export interface TechIconRule {
  key: string;
  label: string;
  match: (lower: string) => boolean;
  render: (cls: string) => ReactNode;
}

const TECH_ICON_RULES: TechIconRule[] = [
  {
    key: "nextjs",
    label: "Next.js",
    match: (l) => l.includes("next"),
    render: (cls) => (
      <SiNextdotjs className={`${cls} text-zinc-950 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "react",
    label: "React.js",
    match: (l) => l.includes("react"),
    render: (cls) => <SiReact className={`${cls} text-[#61DAFB]`} />,
  },
  {
    key: "typescript",
    label: "TypeScript",
    match: (l) => l.includes("typescript") || l === "ts",
    render: (cls) => <SiTypescript className={`${cls} text-[#3178C6]`} />,
  },
  {
    key: "javascript",
    label: "JavaScript",
    match: (l) => l.includes("javascript") || l === "js",
    render: (cls) => <SiJavascript className={`${cls} text-[#EAB308]`} />,
  },
  {
    key: "nodejs",
    label: "Node.js",
    match: (l) => l.includes("node"),
    render: (cls) => <SiNodedotjs className={`${cls} text-[#339933]`} />,
  },
  {
    key: "express",
    label: "Express.js",
    match: (l) => l.includes("express"),
    render: (cls) => (
      <SiExpress className={`${cls} text-zinc-900 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "mongodb",
    label: "MongoDB",
    match: (l) => l.includes("mongo"),
    render: (cls) => <SiMongodb className={`${cls} text-[#47A248]`} />,
  },
  {
    key: "sqlite",
    label: "SQLite",
    match: (l) => l.includes("sqlite") || /my\s*sql\s*lite/.test(l),
    render: (cls) => <SiSqlite className={`${cls} text-[#0F80CC]`} />,
  },
  {
    key: "mysql",
    label: "MySQL",
    match: (l) => /my\s*sql/.test(l),
    render: (cls) => <SiMysql className={`${cls} text-[#4479A1]`} />,
  },
  {
    key: "postgresql",
    label: "PostgreSQL",
    match: (l) => l.includes("postgres"),
    render: (cls) => <SiPostgresql className={`${cls} text-[#4169E1]`} />,
  },
  {
    key: "prisma",
    label: "Prisma ORM",
    match: (l) => l.includes("prisma"),
    render: (cls) => (
      <SiPrisma className={`${cls} text-zinc-900 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "drizzle",
    label: "Drizzle",
    match: (l) => l.includes("drizzle"),
    render: (cls) => <SiDrizzle className={`${cls} text-[#84CC16]`} />,
  },
  {
    key: "tailwind",
    label: "Tailwind CSS",
    match: (l) => l.includes("tailwind"),
    render: (cls) => <SiTailwindcss className={`${cls} text-[#06B6D4]`} />,
  },
  {
    key: "github",
    label: "GitHub",
    match: (l) => /git[\s-]*hub/.test(l),
    render: (cls) => (
      <SiGithub className={`${cls} text-zinc-950 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "git",
    label: "Git",
    match: (l) => /\bgit\b/.test(l),
    render: (cls) => <SiGit className={`${cls} text-[#F05032]`} />,
  },
  {
    key: "postman",
    label: "Postman",
    match: (l) => l.includes("postman"),
    render: (cls) => <SiPostman className={`${cls} text-[#FF6C37]`} />,
  },
  {
    key: "vscode",
    label: "VS Code",
    match: (l) => l.includes("vs code") || l.includes("vscode"),
    render: (cls) => <VscVscode className={`${cls} text-[#007ACC]`} />,
  },
  {
    key: "docker",
    label: "Docker",
    match: (l) => l.includes("docker"),
    render: (cls) => <SiDocker className={`${cls} text-[#2496ED]`} />,
  },
  {
    key: "redis",
    label: "Redis",
    match: (l) => l.includes("redis"),
    render: (cls) => <SiRedis className={`${cls} text-[#DC382D]`} />,
  },
  {
    key: "graphql",
    label: "GraphQL",
    match: (l) => l.includes("graphql"),
    render: (cls) => <SiGraphql className={`${cls} text-[#E10098]`} />,
  },
  {
    key: "vercel",
    label: "Vercel",
    match: (l) => l.includes("vercel"),
    render: (cls) => (
      <SiVercel className={`${cls} text-zinc-950 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "html5",
    label: "HTML5",
    match: (l) => l.includes("html"),
    render: (cls) => <SiHtml5 className={`${cls} text-[#E34F26]`} />,
  },
  {
    key: "css3",
    label: "CSS3",
    match: (l) => l.includes("css") && !l.includes("tailwind"),
    render: (cls) => <SiCss3 className={`${cls} text-[#1572B6]`} />,
  },
  {
    key: "sass",
    label: "Sass",
    match: (l) => l.includes("sass") || l.includes("scss"),
    render: (cls) => <SiSass className={`${cls} text-[#CC6699]`} />,
  },
  {
    key: "bootstrap",
    label: "Bootstrap",
    match: (l) => l.includes("bootstrap"),
    render: (cls) => <SiBootstrap className={`${cls} text-[#7952B3]`} />,
  },
  {
    key: "python",
    label: "Python",
    match: (l) => l.includes("python"),
    render: (cls) => <SiPython className={`${cls} text-[#3776AB]`} />,
  },
  {
    key: "redux",
    label: "Redux",
    match: (l) => l.includes("redux"),
    render: (cls) => <SiRedux className={`${cls} text-[#764ABC]`} />,
  },
  {
    key: "firebase",
    label: "Firebase",
    match: (l) => l.includes("firebase"),
    render: (cls) => <SiFirebase className={`${cls} text-[#F59E0B]`} />,
  },
  {
    key: "supabase",
    label: "Supabase",
    match: (l) => l.includes("supabase"),
    render: (cls) => <SiSupabase className={`${cls} text-[#3ECF8E]`} />,
  },
  {
    key: "linux",
    label: "Linux",
    match: (l) => l.includes("linux"),
    render: (cls) => (
      <SiLinux className={`${cls} text-zinc-800 dark:text-zinc-200 gold:text-zinc-200`} />
    ),
  },
  {
    key: "nginx",
    label: "Nginx",
    match: (l) => l.includes("nginx"),
    render: (cls) => <SiNginx className={`${cls} text-[#009639]`} />,
  },
  {
    key: "figma",
    label: "Figma",
    match: (l) => l.includes("figma"),
    render: (cls) => <SiFigma className={`${cls} text-[#F24E1E]`} />,
  },
  {
    key: "framer",
    label: "Framer",
    match: (l) => l.includes("framer"),
    render: (cls) => (
      <SiFramer className={`${cls} text-zinc-950 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "vite",
    label: "Vite",
    match: (l) => l.includes("vite"),
    render: (cls) => <SiVite className={`${cls} text-[#646CFF]`} />,
  },
  {
    key: "nestjs",
    label: "NestJS",
    match: (l) => l.includes("nest"),
    render: (cls) => <SiNestjs className={`${cls} text-[#E0234E]`} />,
  },
  {
    key: "jest",
    label: "Jest",
    match: (l) => l.includes("jest"),
    render: (cls) => <SiJest className={`${cls} text-[#C21325]`} />,
  },
  {
    key: "cpp",
    label: "C++",
    match: (l) => l.includes("c++") || l.includes("cpp"),
    render: (cls) => <SiCplusplus className={`${cls} text-[#00599C]`} />,
  },
  {
    key: "aws",
    label: "AWS",
    match: (l) => l.includes("aws") || l.includes("amazon"),
    render: (cls) => <SiAmazonwebservices className={`${cls} text-[#FF9900]`} />,
  },
  {
    key: "kubernetes",
    label: "Kubernetes",
    match: (l) => l.includes("kubernetes") || l.includes("k8s"),
    render: (cls) => <SiKubernetes className={`${cls} text-[#326CE5]`} />,
  },
  {
    key: "socketio",
    label: "Socket.io",
    match: (l) => l.includes("socket"),
    render: (cls) => (
      <SiSocketdotio className={`${cls} text-zinc-950 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "mui",
    label: "Material UI",
    match: (l) => l.includes("mui") || l.includes("material"),
    render: (cls) => <SiMui className={`${cls} text-[#007FFF]`} />,
  },
  {
    key: "shadcn",
    label: "shadcn/ui",
    match: (l) => l.includes("shadcn"),
    render: (cls) => (
      <SiShadcnui className={`${cls} text-zinc-950 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "stripe",
    label: "Stripe",
    match: (l) => l.includes("stripe"),
    render: (cls) => <SiStripe className={`${cls} text-[#635BFF]`} />,
  },
  {
    key: "openai",
    label: "OpenAI",
    match: (l) => l.includes("openai"),
    render: (cls) => (
      <SiOpenai className={`${cls} text-zinc-950 dark:text-white gold:text-white`} />
    ),
  },
  {
    key: "wordpress",
    label: "WordPress",
    match: (l) => l.includes("wordpress"),
    render: (cls) => <SiWordpress className={`${cls} text-[#21759B]`} />,
  },
  {
    key: "php",
    label: "PHP",
    match: (l) => l.includes("php"),
    render: (cls) => <SiPhp className={`${cls} text-[#777BB4]`} />,
  },
  {
    key: "laravel",
    label: "Laravel",
    match: (l) => l.includes("laravel"),
    render: (cls) => <SiLaravel className={`${cls} text-[#FF2D20]`} />,
  },
  {
    key: "responsive",
    label: "Responsive",
    match: (l) => l.includes("responsive"),
    render: (cls) => (
      <MonitorSmartphone className={`${cls} text-zinc-800 dark:text-zinc-200 gold:text-[#D4AF37]`} />
    ),
  },
  {
    key: "uiux",
    label: "UI/UX",
    match: (l) => l.includes("ui/ux") || l.includes("design system"),
    render: (cls) => <Palette className={`${cls} text-pink-500`} />,
  },
  {
    key: "smtp",
    label: "SMTP / Mail",
    match: (l) => l.includes("smtp") || l.includes("mail") || l.includes("email"),
    render: (cls) => <Mail className={`${cls} text-amber-500`} />,
  },
  {
    key: "database",
    label: "Database",
    match: (l) => l.includes("database") || l.includes("sql"),
    render: (cls) => <Database className={`${cls} text-indigo-500`} />,
  },
  {
    key: "seo",
    label: "SEO / Growth",
    match: (l) => l.includes("seo") || l.includes("marketing"),
    render: (cls) => <TrendingUp className={`${cls} text-emerald-500`} />,
  },
  {
    key: "api",
    label: "REST API",
    match: (l) => l.includes("api") || l.includes("backend") || l.includes("server"),
    render: (cls) => (
      <Server className={`${cls} text-zinc-800 dark:text-zinc-200 gold:text-[#D4AF37]`} />
    ),
  },
  {
    key: "testing",
    label: "QA / Testing",
    match: (l) => l.includes("test") || l.includes("qa"),
    render: (cls) => <CheckCircle2 className={`${cls} text-emerald-500`} />,
  },
];

export const ICON_PRESETS = TECH_ICON_RULES.map(({ key, label, render }) => ({
  key,
  label,
  render,
}));

export function isCustomIconUrl(icon?: string): boolean {
  if (!icon) return false;
  const trimmed = icon.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:")
  );
}

export function getTechIcon(
  name: string,
  className = "h-4 w-4",
  customIcon?: string
): ReactNode {
  const iconVal = customIcon?.trim();
  if (iconVal) {
    if (isCustomIconUrl(iconVal)) {
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={iconVal}
          alt={name || "Tech icon"}
          className={`${className} object-contain rounded-xs`}
        />
      );
    }

    const byKey = TECH_ICON_RULES.find((rule) => rule.key === iconVal);
    if (byKey) return byKey.render(className);
  }

  const lower = name.toLowerCase().trim();
  const matched = TECH_ICON_RULES.find((rule) => rule.match(lower));
  if (matched) return matched.render(className);

  return (
    <Code2
      className={`${className} text-zinc-600 dark:text-zinc-300 gold:text-[#D4AF37]`}
    />
  );
}
