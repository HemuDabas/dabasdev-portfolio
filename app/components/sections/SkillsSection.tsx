"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SiteProfileData } from "@/lib/types";

interface SkillsSectionProps {
  profile: SiteProfileData;
}

function SkillBentoCard({
  name,
  percentage,
  category,
}: {
  name: string;
  percentage: number;
  category: string;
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
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-xs transition hover:border-zinc-400 dark:border-zinc-800/90 dark:bg-[#111114] dark:hover:border-zinc-600/80 gold:border-[#D4AF37]/25 gold:bg-[#0D0C09] gold:hover:border-[#D4AF37]/60"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
            {name}
          </h3>
          {category && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 gold:text-[#D4AF37]/80">
              {category}
            </span>
          )}
        </div>
        <span className="rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-xs font-semibold text-zinc-800 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#F3D27A]">
          {percentage}%
        </span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 gold:bg-zinc-900 overflow-hidden">
        <div
          className="h-full rounded-full bg-zinc-900 dark:bg-gradient-to-r dark:from-zinc-400 dark:to-white gold:bg-gradient-to-r gold:from-[#9E7B1C] gold:to-[#F3D27A] transition-all duration-1000 ease-out"
          style={{ width: animate ? `${percentage}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection({ profile }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState("All");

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

  return (
    <section id="skills" className="px-4 sm:px-6 py-16">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 gold:text-[#D4AF37]">
              02 // Architecture &amp; Stack
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {profile.skillsHeading}
            </h2>
            {profile.skillsSubtitle && (
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {profile.skillsSubtitle}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, idx) => (
            <SkillBentoCard
              key={`${skill.name}-${idx}`}
              name={skill.name}
              percentage={skill.percentage}
              category={skill.category}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
