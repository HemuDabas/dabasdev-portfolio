"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { getTechIcon } from "@/lib/tech-icons";
import type { SiteProfileData } from "@/lib/types";

interface SkillsSectionProps {
  profile: SiteProfileData;
}

const COMPACT_LIMIT = 12;

function SkillBentoCard({
  name,
  percentage,
  category,
  icon,
}: {
  name: string;
  percentage: number;
  category: string;
  icon?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="group flex items-center gap-3 rounded-xl border border-zinc-200/90 bg-white px-3.5 py-3 shadow-2xs transition hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-xs dark:border-zinc-800/90 dark:bg-[#111114] dark:hover:border-zinc-600/80 gold:border-[#D4AF37]/25 gold:bg-[#0D0C09] gold:hover:border-[#D4AF37]/60"
    >
      {/* Skill-specific Icon Badge */}
      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 transition group-hover:scale-105 dark:border-zinc-800 dark:bg-[#18181c] gold:border-[#D4AF37]/25 gold:bg-[#15130E]">
        {getTechIcon(name, "h-4 w-4", icon)}
      </span>

      {/* Name, Percentage & Slim Progress Bar */}
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <h3
            title={name}
            className="truncate text-xs sm:text-[13px] font-semibold text-zinc-950 dark:text-white"
          >
            {name}
          </h3>
          <span className="shrink-0 font-mono text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 gold:text-[#F3D27A]">
            {percentage}%
          </span>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-200/90 dark:bg-zinc-800 gold:bg-zinc-900">
          <div
            className="h-full rounded-full bg-zinc-900 dark:bg-gradient-to-r dark:from-zinc-400 dark:to-white gold:bg-gradient-to-r gold:from-[#9E7B1C] gold:to-[#F3D27A] transition-all duration-1000 ease-out"
            style={{ width: animate ? `${percentage}%` : "0%" }}
          />
        </div>

        {category && (
          <p className="truncate font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 gold:text-[#D4AF37]/75">
            {category}
          </p>
        )}
      </div>
    </div>
  );
}

export default function SkillsSection({ profile }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(profile.skills.map((s) => s.category || "General").filter(Boolean))
    );
    return ["All", ...unique];
  }, [profile.skills]);

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") return profile.skills;
    return profile.skills.filter((s) => s.category === activeCategory);
  }, [profile.skills, activeCategory]);

  const canCollapse =
    activeCategory === "All" && filteredSkills.length > COMPACT_LIMIT;

  const visibleSkills =
    canCollapse && !showAll
      ? filteredSkills.slice(0, COMPACT_LIMIT)
      : filteredSkills;

  return (
    <section id="skills" className="px-4 sm:px-6 py-12">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 gold:text-[#D4AF37]">
              02 // Architecture &amp; Stack
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {profile.skillsHeading}
            </h2>
            {profile.skillsSubtitle && (
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {profile.skillsSubtitle}
              </p>
            )}
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-1 rounded-xl border border-zinc-200/90 bg-white p-1 shadow-2xs dark:border-zinc-800/90 dark:bg-[#111114] gold:border-[#D4AF37]/25 gold:bg-[#0D0C09] max-w-full lg:max-w-2xl">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setShowAll(false);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                      active
                        ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 gold:bg-[#D4AF37] gold:text-black"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {visibleSkills.map((skill, idx) => (
            <SkillBentoCard
              key={`${skill.name}-${skill.category}-${idx}`}
              name={skill.name}
              percentage={skill.percentage}
              category={skill.category}
              icon={skill.icon}
            />
          ))}
        </div>

        {canCollapse && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs transition hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white gold:border-[#D4AF37]/30 gold:bg-[#0D0C09] gold:text-[#F3D27A]"
            >
              {showAll ? (
                <>
                  Show fewer
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Show all {filteredSkills.length} skills
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
