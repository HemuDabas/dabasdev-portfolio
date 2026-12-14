"use client";

import { motion } from "framer-motion";
import { Briefcase, Check, Code2, GraduationCap, Layers, User } from "lucide-react";
import type { SiteProfileData } from "@/lib/types";

interface AboutSectionProps {
  profile: SiteProfileData;
}

export default function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="px-4 sm:px-6 py-14">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-2 max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 gold:text-[#D4AF37]">
            04 // Engineering Background
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {profile.aboutHeading}
          </h2>
          <div className="h-[3px] w-16 rounded-full bg-gradient-to-r from-zinc-950 via-zinc-500 to-zinc-200 dark:from-white dark:via-zinc-500 dark:to-zinc-800 gold:from-[#D4AF37] gold:to-[#F3D27A]" />
          {profile.aboutSubtitle && (
            <p className="pt-1 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {profile.aboutSubtitle}
            </p>
          )}
        </motion.div>

        {/* Bento Row 1: Intro (Dark B&W Gradient) & Full-Stack Delivery (Light/Obsidian B&W Gradient) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden lg:col-span-6 rounded-2xl border border-zinc-800/90 bg-gradient-to-br from-black via-zinc-900 to-zinc-800 p-7 sm:p-8 space-y-5 text-white shadow-xl dark:border-zinc-700/70 dark:from-[#08080a] dark:via-[#141419] dark:to-[#22222b] gold:border-[#D4AF37]/30 gold:from-[#0D0C09] gold:via-[#14110a] gold:to-[#1d180d]"
          >
            {/* Ambient Monochrome Radial Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 bottom-6 h-44 w-44 rounded-full border border-white/[0.07]"
            />

            <div className="relative z-10 flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-xs gold:border-[#D4AF37]/40 gold:text-[#F3D27A]">
                <Code2 className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {profile.introTitle}
              </h3>
            </div>

            <div
              className="relative z-10 tiptap-content text-sm sm:text-base text-zinc-300 leading-relaxed [&_strong]:text-white [&_strong]:font-semibold"
              dangerouslySetInnerHTML={{ __html: profile.introBody }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative overflow-hidden lg:col-span-6 rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-white via-zinc-50 to-zinc-100/90 p-7 sm:p-8 flex flex-col justify-between space-y-5 shadow-sm dark:border-zinc-800/90 dark:from-[#16161c] dark:via-[#111115] dark:to-[#0a0a0d] dark:shadow-xl gold:border-[#D4AF37]/25 gold:from-[#12100b] gold:to-[#090806]"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-950 to-zinc-700 text-white shadow-xs dark:from-white dark:to-zinc-300 dark:text-zinc-950 gold:from-[#D4AF37] gold:to-[#9E7B1C] gold:text-black">
                  <Layers className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {profile.expertiseTitle}
                </h3>
              </div>
              <div
                className="tiptap-content text-sm sm:text-base text-zinc-700 dark:text-zinc-300"
                dangerouslySetInnerHTML={{ __html: profile.expertiseBody }}
              />
            </div>

            {profile.expertisePoints.length > 0 && (
              <ul className="space-y-2.5 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-5">
                {profile.expertisePoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-950 to-zinc-700 text-white dark:from-white dark:to-zinc-300 dark:text-zinc-950 gold:from-[#D4AF37] gold:to-[#9E7B1C] gold:text-black">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </div>

        {/* Bento Row 2: Experience & Qualifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden lg:col-span-6 rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-white via-white to-zinc-100/80 p-7 sm:p-8 shadow-sm dark:border-zinc-800/90 dark:from-[#15151a] dark:via-[#101014] dark:to-[#09090c] dark:shadow-xl gold:border-[#D4AF37]/25 gold:from-[#12100b] gold:to-[#090806]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-zinc-950 via-zinc-400 to-transparent dark:from-white dark:via-zinc-600 dark:to-transparent gold:from-[#D4AF37] gold:to-transparent"
            />

            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-950 to-zinc-700 text-white shadow-xs dark:from-white dark:to-zinc-300 dark:text-zinc-950 gold:from-[#D4AF37] gold:to-[#9E7B1C] gold:text-black">
                <Briefcase className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                Professional Experience
              </h3>
            </div>

            <div className="space-y-6">
              {profile.experiences.map((exp, idx) => (
                <div key={idx} className="relative pl-6 space-y-2.5">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-0 w-[1.5px] bg-gradient-to-b from-zinc-950 via-zinc-300 to-transparent dark:from-white dark:via-zinc-700 dark:to-transparent"
                  />
                  <span className="absolute -left-[4px] top-1.5 h-2.5 w-2.5 rounded-full bg-zinc-950 ring-4 ring-white dark:bg-white dark:ring-[#121216] gold:bg-[#D4AF37]" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-semibold text-zinc-950 dark:text-white">
                      {exp.role}
                    </h4>
                    {exp.duration && (
                      <span className="rounded-full bg-gradient-to-r from-zinc-950 to-zinc-800 px-3 py-0.5 font-mono text-[11px] font-medium text-white shadow-2xs dark:from-white dark:to-zinc-200 dark:text-zinc-950 gold:from-[#D4AF37] gold:to-[#9E7B1C] gold:text-black">
                        {exp.duration}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {exp.company}
                  </p>
                  {exp.summary && (
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {exp.summary}
                    </p>
                  )}
                  {exp.highlights.length > 0 && (
                    <ul className="pt-1 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc list-inside marker:text-zinc-400 dark:marker:text-zinc-500">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Qualifications */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative overflow-hidden lg:col-span-6 rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-white via-white to-zinc-100/80 p-7 sm:p-8 shadow-sm dark:border-zinc-800/90 dark:from-[#15151a] dark:via-[#101014] dark:to-[#09090c] dark:shadow-xl gold:border-[#D4AF37]/25 gold:from-[#12100b] gold:to-[#090806]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-zinc-950 via-zinc-400 to-transparent dark:from-white dark:via-zinc-600 dark:to-transparent gold:from-[#D4AF37] gold:to-transparent"
            />

            <div className="flex items-center gap-3 mb-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-950 to-zinc-700 text-white shadow-xs dark:from-white dark:to-zinc-300 dark:text-zinc-950 gold:from-[#D4AF37] gold:to-[#9E7B1C] gold:text-black">
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                Education &amp; Qualifications
              </h3>
            </div>

            <div className="space-y-5">
              {profile.qualifications.map((qual, idx) => (
                <div key={idx} className="relative pl-6 space-y-1">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 bottom-0 w-[1.5px] bg-gradient-to-b from-zinc-500 via-zinc-200 to-transparent dark:from-zinc-400 dark:via-zinc-800 dark:to-transparent"
                  />
                  <span className="absolute -left-[3.5px] top-1.5 h-2 w-2 rounded-full bg-zinc-700 ring-4 ring-white dark:bg-zinc-300 dark:ring-[#121216]" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-white">
                      {qual.title}
                    </h4>
                    {qual.year && (
                      <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-800 dark:border-zinc-700 dark:bg-[#1a1a20] dark:text-zinc-200">
                        {qual.year}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {qual.institution}
                  </p>
                  {qual.location && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {qual.location}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bento Row 3: Personal Quick Details (Black & White Gradient Bar) */}
        {profile.personalDetails.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl border border-zinc-800/90 bg-gradient-to-r from-black via-zinc-900 to-zinc-800 p-6 sm:p-7 text-white shadow-xl dark:border-zinc-700/70 dark:from-[#0b0b0e] dark:via-[#14141a] dark:to-[#1f1f28] gold:border-[#D4AF37]/30 gold:from-[#0D0C09] gold:to-[#17130b]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 right-10 h-48 w-48 rounded-full bg-white/[0.08] blur-3xl"
            />

            <div className="relative z-10 flex items-center gap-3 mb-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white gold:border-[#D4AF37]/40 gold:text-[#F3D27A]">
                <User className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold tracking-tight text-white">
                Developer Snapshot
              </h3>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {profile.personalDetails.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur-xs transition hover:border-white/25 hover:bg-white/[0.11] gold:border-[#D4AF37]/20 gold:hover:border-[#D4AF37]/50"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
