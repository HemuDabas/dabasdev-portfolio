"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  FileText,
  GitBranch,
  MapPin,
  Rocket,
} from "lucide-react";
import { FaGithub, FaGlobe, FaLinkedin, FaTwitter } from "react-icons/fa";
import { CORE_HERO_TECH_STACK, getTechIcon } from "@/lib/tech-icons";
import type { HeroTechItem, ResumeLinkItem, SiteProfileData } from "@/lib/types";

interface HeroProps {
  profile: SiteProfileData;
}

function resolveHeroTechStack(
  savedItems: HeroTechItem[] | undefined,
  savedStrings: string[] | undefined
): HeroTechItem[] {
  const explicitItems = (savedItems || [])
    .filter((i) => i && i.name.trim() !== "")
    .map((i) => ({ name: i.name.trim(), icon: i.icon?.trim() || "" }));

  if (explicitItems.length > 0) return explicitItems;

  const cleaned = (savedStrings || []).map((t) => t.trim()).filter(Boolean);
  if (cleaned.length > 6) {
    return cleaned.map((name) => ({ name }));
  }

  const seen = new Set<string>();
  const merged: HeroTechItem[] = [];

  for (const item of [...CORE_HERO_TECH_STACK, ...cleaned]) {
    const key = item.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push({ name: item });
    }
  }
  return merged;
}

function getSocialIcon(platform: string) {
  const lower = platform.toLowerCase();
  if (lower.includes("github")) return <FaGithub />;
  if (lower.includes("linkedin")) return <FaLinkedin />;
  if (lower.includes("twitter") || lower === "x") return <FaTwitter />;
  return <FaGlobe />;
}

export default function Hero({ profile }: HeroProps) {
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);

  const stats =
    profile.bentoStats && profile.bentoStats.length > 0
      ? profile.bentoStats
      : [
          { value: "1+ Yrs Prod", label: "Production Experience" },
          { value: "9+ Live Apps", label: "Deployed & Scaling" },
        ];

  const displayedTechStack = resolveHeroTechStack(
    profile.heroTechStackItems,
    profile.heroTechStack
  );

  const resumeList: ResumeLinkItem[] = [
    ...(profile.resumeLinks || []).filter((r) => r.url?.trim()),
    ...(profile.resumeUrl?.trim() &&
    !(profile.resumeLinks || []).some((r) => r.url === profile.resumeUrl)
      ? [{ label: "Resume", url: profile.resumeUrl }]
      : []),
  ];

  return (
    <section className="relative px-4 sm:px-6 pt-6 pb-12">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left Main Hero Bento Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-10 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] dark:shadow-2xl gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]"
        >
          <div className="space-y-6">
            {/* Top Status + Brand Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-300 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#F3D27A]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {profile.availabilityText || "Available for Work"}
              </div>

              {profile.brandName && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-[#16161a] dark:text-zinc-400 gold:border-[#D4AF37]/25 gold:bg-[#15130E] gold:text-[#D4AF37]">
                  {profile.brandName}
                </span>
              )}
            </div>

            {/* Display Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-zinc-950 dark:text-white">
              {profile.heroGreeting} —{" "}
              <span className="text-zinc-500 dark:text-zinc-300 gold:text-[#E5C158]">
                {profile.heroRole}
              </span>
            </h1>

            {/* Tagline */}
            <p className="max-w-xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {profile.heroTagline}
            </p>

            {/* Primary, Work & Resume Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 gold:bg-[#D4AF37] gold:text-black gold:hover:bg-[#E5C158] transition shadow-sm"
              >
                {profile.heroPrimaryCta || "Get in Touch"}
              </button>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("portfolio")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-800 hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700/90 dark:bg-[#18181c] dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:text-white gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-zinc-100 gold:hover:border-[#D4AF37] transition"
              >
                {profile.heroSecondaryCta || "Selected Work"}
                <ArrowUpRight className="h-4 w-4" />
              </button>

              {resumeList.length === 1 && (
                <a
                  href={resumeList[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 hover:border-zinc-500 dark:border-zinc-700 dark:bg-[#16161a] dark:text-zinc-200 dark:hover:border-zinc-500 gold:border-[#D4AF37]/40 gold:bg-[#15130E] gold:text-[#F3D27A] gold:hover:border-[#D4AF37] transition"
                >
                  <FileText className="h-4 w-4" />
                  {resumeList[0].label || "Resume"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {resumeList.length > 1 && (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setResumeMenuOpen((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 hover:border-zinc-500 dark:border-zinc-700 dark:bg-[#16161a] dark:text-zinc-200 dark:hover:border-zinc-500 gold:border-[#D4AF37]/40 gold:bg-[#15130E] gold:text-[#F3D27A] gold:hover:border-[#D4AF37] transition"
                  >
                    <FileText className="h-4 w-4" />
                    Resumes
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>

                  {resumeMenuOpen && (
                    <div className="absolute left-0 mt-2 w-56 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl z-30 dark:border-zinc-800 dark:bg-[#16161a] gold:border-[#D4AF37]/30 gold:bg-[#11100d]">
                      {resumeList.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setResumeMenuOpen(false)}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800 gold:text-zinc-200 gold:hover:bg-[#1E1A11] gold:hover:text-[#F3D27A] transition"
                        >
                          <span className="truncate">
                            {item.label || "Resume"}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Metadata Hairline */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 dark:border-zinc-800/90 gold:border-[#D4AF37]/20 pt-5 font-mono text-xs text-zinc-500">
            <span>
              {profile.locationBadge || "Based in New Delhi, IN / UTC+5:30"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 gold:text-[#D4AF37]">
              <GitBranch className="h-3.5 w-3.5" />
              {profile.versionBadge || "v2.0.0"}
            </span>
          </div>
        </motion.div>

        {/* Right Bento Column: Developer Identity Card + Stats + Tech Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          {/* Developer Identity Card — Black & White Gradient Combination */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-gradient-to-br from-black via-zinc-900 to-zinc-800 p-5 sm:p-6 text-white shadow-xl dark:border-zinc-700/70 dark:from-[#09090b] dark:via-[#141418] dark:to-[#222229] gold:border-[#D4AF37]/35">
            {/* Subtle Ambient B&W Gradient Glow & Decorative Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-zinc-400/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 top-6 h-44 w-44 rounded-full border border-white/[0.08]"
            />

            <div className="relative z-10 flex items-center gap-4 sm:gap-5">
              {/* Rounded Profile Image with Monochrome Gradient Ring & Status Dot */}
              <div className="relative shrink-0">
                <div className="rounded-full bg-gradient-to-tr from-zinc-600 via-white to-zinc-400 p-[2.5px] shadow-[0_0_24px_rgba(255,255,255,0.16)]">
                  <div className="h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full bg-zinc-950">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={profile.profileImage || "/img2.webp"}
                      alt={profile.heroGreeting}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
                <span
                  title={profile.availabilityText || "Available for Work"}
                  className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-zinc-950 p-[2.5px]"
                >
                  <span className="h-full w-full rounded-full bg-emerald-500" />
                </span>
              </div>

              {/* Identity Metadata */}
              <div className="min-w-0 flex-1 space-y-1.5">
                <h2 className="truncate text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {profile.heroGreeting}
                </h2>
                <p className="text-xs sm:text-sm font-medium text-zinc-300 leading-snug">
                  {profile.heroRole}
                </p>
                {profile.location && (
                  <p className="inline-flex items-center gap-1.5 pt-0.5 text-xs text-zinc-300/90">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-white" />
                    <span className="truncate">{profile.location}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Social Links & Let's Connect Row */}
            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              {profile.socialLinks.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {profile.socialLinks.map((social, idx) => (
                    <a
                      key={`${social.platform}-${idx}`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.platform}
                      title={social.platform}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-sm text-white backdrop-blur-xs transition hover:border-white hover:bg-white hover:text-black"
                    >
                      {getSocialIcon(social.platform)}
                    </a>
                  ))}
                </div>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-white/15 to-white/5 px-4 py-2 text-xs font-semibold text-white backdrop-blur-xs transition hover:border-white hover:bg-white hover:text-black"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Stat Bento Cards */}
          <div className="grid grid-cols-2 gap-3.5">
            {stats.slice(0, 2).map((stat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() =>
                  document
                    .getElementById(idx === 0 ? "about" : "portfolio")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group text-left rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-white via-white to-zinc-100/80 p-4 sm:p-5 shadow-sm transition hover:border-zinc-400 hover:shadow-md dark:border-zinc-800/90 dark:from-[#141418] dark:via-[#111114] dark:to-[#0c0c0f] dark:hover:border-zinc-600 gold:border-[#D4AF37]/25 gold:from-[#12100b] gold:to-[#0a0906] gold:hover:border-[#D4AF37]/60"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-950 to-zinc-700 text-white shadow-xs dark:from-white dark:to-zinc-300 dark:text-zinc-950 gold:from-[#D4AF37] gold:to-[#9E7B1C] gold:text-black">
                  {idx === 0 ? (
                    <Briefcase className="h-4 w-4" />
                  ) : (
                    <Rocket className="h-4 w-4" />
                  )}
                </span>

                <div className="mt-4 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-base sm:text-lg font-bold tracking-tight leading-tight text-zinc-950 dark:text-white gold:text-[#F3D27A]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {stat.label}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition group-hover:border-zinc-950 group-hover:bg-zinc-950 group-hover:text-white dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-300 dark:group-hover:border-white dark:group-hover:bg-white dark:group-hover:text-zinc-950 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#D4AF37] gold:group-hover:bg-[#D4AF37] gold:group-hover:text-black">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Tech Stack Matrix Bento Card */}
          <div className="flex-1 rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-white via-white to-zinc-50/90 p-5 sm:p-6 space-y-4 shadow-sm dark:border-zinc-800/90 dark:from-[#121216] dark:via-[#111114] dark:to-[#0c0c0e] dark:shadow-xl gold:border-[#D4AF37]/25 gold:from-[#110f0a] gold:to-[#0a0906]">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white gold:text-[#F3D27A]">
                  Tech Stack
                </h2>
                <div className="mt-1.5 h-[3px] w-14 rounded-full bg-gradient-to-r from-zinc-950 via-zinc-600 to-zinc-300 dark:from-white dark:via-zinc-400 dark:to-zinc-700 gold:from-[#D4AF37] gold:to-[#F3D27A]" />
              </div>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("skills")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white gold:text-[#D4AF37] gold:hover:text-[#F3D27A]"
              >
                <span>Core Technologies</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {displayedTechStack.map((tech, idx) => (
                <div
                  key={`${tech.name}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-200/90 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-800 shadow-2xs transition hover:-translate-y-0.5 hover:border-zinc-400 hover:shadow-xs dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-200 dark:hover:border-zinc-600 gold:border-[#D4AF37]/25 gold:bg-[#15130E] gold:text-zinc-200 gold:hover:border-[#D4AF37]/60"
                >
                  <span className="inline-flex shrink-0 items-center justify-center text-sm">
                    {getTechIcon(tech.name, "h-3.5 w-3.5", tech.icon)}
                  </span>
                  <span className="whitespace-nowrap">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
