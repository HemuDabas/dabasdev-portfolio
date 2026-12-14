"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Braces,
  Briefcase,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  FileText,
  GitBranch,
  Layers,
  MapPin,
  Rocket,
  Terminal,
} from "lucide-react";
import { FaGithub, FaGlobe, FaLinkedin, FaTwitter } from "react-icons/fa";
import type { ResumeLinkItem, SiteProfileData } from "@/lib/types";

interface HeroProps {
  profile: SiteProfileData;
}

function getStackIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("mongo") || lower.includes("sql") || lower.includes("db")) {
    return (
      <Database className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400 gold:text-[#D4AF37]" />
    );
  }
  if (lower.includes("node") || lower.includes("api") || lower.includes("express")) {
    return (
      <Cpu className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400 gold:text-[#D4AF37]" />
    );
  }
  if (lower.includes("tailwind") || lower.includes("css") || lower.includes("ui")) {
    return (
      <Layers className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400 gold:text-[#D4AF37]" />
    );
  }
  if (lower.includes("type") || lower.includes("js") || lower.includes("script")) {
    return (
      <Braces className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400 gold:text-[#D4AF37]" />
    );
  }
  if (lower.includes("next")) {
    return (
      <Terminal className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400 gold:text-[#D4AF37]" />
    );
  }
  return (
    <Code2 className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400 gold:text-[#D4AF37]" />
  );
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

        {/* Right Bento Column: Developer Identity Card + Tech Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-5 flex flex-col gap-4"
        >
          {/* Developer Identity & Stats Bento Card */}
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-5 sm:p-6 space-y-5 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] dark:shadow-xl gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]">
            <div className="flex items-center gap-4">
              {/* Crisp Square Avatar */}
              <div className="relative h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-xs dark:border-zinc-700/80 dark:bg-[#18181c] gold:border-[#D4AF37]/40">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.profileImage || "/img2.webp"}
                  alt={profile.heroGreeting}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Identity Metadata */}
              <div className="min-w-0 flex-1 space-y-2">
                <div>
                  <h2 className="truncate text-lg font-bold tracking-tight text-zinc-950 dark:text-white gold:text-[#F3D27A]">
                    {profile.heroGreeting}
                  </h2>
                  <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    {profile.heroRole}
                  </p>
                </div>

                {profile.location && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 shrink-0 gold:text-[#D4AF37]" />
                    <span className="truncate">{profile.location}</span>
                  </p>
                )}

                {profile.socialLinks.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {profile.socialLinks.map((social, idx) => (
                      <a
                        key={`${social.platform}-${idx}`}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.platform}
                        title={social.platform}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-xs text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white gold:border-[#D4AF37]/25 gold:bg-[#15130E] gold:text-[#E5C158] gold:hover:border-[#D4AF37] transition"
                      >
                        {getSocialIcon(social.platform)}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Stat Tiles */}
            <div className="grid grid-cols-2 gap-3 pt-1 border-t border-zinc-100 dark:border-zinc-800/80 gold:border-[#D4AF37]/20">
              {stats.slice(0, 2).map((stat, idx) => (
                <div
                  key={idx}
                  className="mt-3 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-3.5 dark:border-zinc-800/90 dark:bg-[#16161a] gold:border-[#D4AF37]/20 gold:bg-[#15130E]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-base sm:text-lg font-bold tracking-tight text-zinc-950 dark:text-white gold:text-[#F3D27A]">
                      {stat.value}
                    </p>
                    {idx === 0 ? (
                      <Briefcase className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 gold:text-[#D4AF37] shrink-0" />
                    ) : (
                      <Rocket className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 gold:text-[#D4AF37] shrink-0" />
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Matrix Bento Card */}
          <div className="flex-1 rounded-2xl border border-zinc-200/90 bg-white p-5 space-y-3.5 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] dark:shadow-xl gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 gold:text-[#D4AF37]">
                Tech Stack
              </h2>
              <span className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                CORE MATRIX
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {profile.heroTechStack.slice(0, 6).map((tech) => (
                <div
                  key={tech}
                  className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-[#16161a] dark:text-zinc-200 dark:hover:border-zinc-600 gold:border-[#D4AF37]/20 gold:bg-[#15130E] gold:text-zinc-200 gold:hover:border-[#D4AF37]/60"
                >
                  {getStackIcon(tech)}
                  <span className="truncate">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
