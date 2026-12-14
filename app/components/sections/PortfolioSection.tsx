"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { ProjectData, SiteProfileData } from "@/lib/types";

interface PortfolioSectionProps {
  profile: SiteProfileData;
  projects: ProjectData[];
}

export default function PortfolioSection({
  profile,
  projects,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category || "Web App").filter(Boolean))
    );
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  const featuredList =
    activeCategory === "All"
      ? filtered.filter((p) => p.featured).slice(0, 2)
      : [];
  const featuredIds = new Set(featuredList.map((p) => p.slug));
  const restList = filtered.filter((p) => !featuredIds.has(p.slug));

  const renderCard = (project: ProjectData, index: number, large = false) => (
    <motion.article
      key={project._id || project.slug}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(index * 0.05, 0.25), duration: 0.4 }}
      className="group flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6 shadow-sm transition duration-300 hover:border-zinc-400 dark:border-zinc-800/90 dark:bg-[#111114] dark:hover:border-zinc-600/90 dark:shadow-xl gold:border-[#D4AF37]/25 gold:bg-[#0D0C09] gold:hover:border-[#D4AF37]/60"
    >
      <div className="space-y-4">
        {/* Card Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <Link href={`/projects/${project.slug}`}>
              <h3
                className={`font-semibold tracking-tight text-zinc-950 dark:text-white group-hover:underline underline-offset-4 ${
                  large ? "text-xl" : "text-lg"
                }`}
              >
                {project.title}
              </h3>
            </Link>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 truncate">
              {project.category || "Web App"}
              {project.techStack.length > 0
                ? ` · ${project.techStack.slice(0, 3).join(" / ")}`
                : ""}
            </p>
          </div>

          {project.featured && (
            <span className="shrink-0 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-800 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/40 gold:bg-[#15130E] gold:text-[#F3D27A]">
              Featured
            </span>
          )}
        </div>

        {/* Recessed App Preview Frame */}
        <Link
          href={`/projects/${project.slug}`}
          className="block overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800/90 dark:bg-[#0b0b0d] gold:border-[#D4AF37]/20 gold:bg-[#070705]"
        >
          <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-3 py-1.5 dark:border-zinc-800/80 dark:bg-[#151519] gold:border-[#D4AF37]/15 gold:bg-[#14120D]">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
              <span className="h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            </div>
            <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 truncate max-w-[160px]">
              {project.slug}
            </span>
          </div>

          <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.coverImage || "/1.png"}
              alt={project.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </Link>

        {/* Short Description */}
        {project.shortDescription && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>
        )}
      </div>

      {/* Footer Actions */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800/80 pt-4">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white transition"
        >
          <FileText className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
          Case Study
        </Link>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white transition"
            >
              <FaGithub className="h-3.5 w-3.5" />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-950 hover:text-white dark:border-zinc-700 dark:bg-[#18181c] dark:text-white dark:hover:bg-white dark:hover:text-zinc-950 gold:border-[#D4AF37]/40 gold:bg-[#15130E] gold:text-[#F3D27A] gold:hover:bg-[#D4AF37] gold:hover:text-black transition"
            >
              Live
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );

  return (
    <section id="portfolio" className="px-4 sm:px-6 py-16">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 gold:text-[#D4AF37]">
              01 // Selected Work
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {profile.portfolioHeading}
            </h2>
            {profile.portfolioSubtitle && (
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {profile.portfolioSubtitle}
              </p>
            )}
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-1.5 rounded-xl border border-zinc-200/90 bg-white p-1.5 shadow-xs dark:border-zinc-800/90 dark:bg-[#111114] gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 gold:bg-[#D4AF37] gold:text-black shadow-xs"
                        : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white gold:hover:text-[#F3D27A]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-400">
            No projects published in this category yet.
          </div>
        ) : (
          <div className="space-y-4">
            {/* Featured 2-Column Showcase Row */}
            {featuredList.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {featuredList.map((project, idx) =>
                  renderCard(project, idx, true)
                )}
              </div>
            )}

            {/* Remaining Bento Grid */}
            {restList.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {restList.map((project, idx) =>
                  renderCard(project, idx + featuredList.length, false)
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
