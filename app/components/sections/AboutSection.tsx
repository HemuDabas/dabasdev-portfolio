"use client";

import { motion } from "framer-motion";
import { Briefcase, Check, Code2, GraduationCap, Layers, User } from "lucide-react";
import type { SiteProfileData } from "@/lib/types";

interface AboutSectionProps {
  profile: SiteProfileData;
}

export default function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section id="about" className="px-4 sm:px-6 py-16">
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
            03 // Engineering Background
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {profile.aboutHeading}
          </h2>
          {profile.aboutSubtitle && (
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {profile.aboutSubtitle}
            </p>
          )}
        </motion.div>

        {/* Bento Row 1: Intro & Full-Stack Delivery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-8 space-y-4 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#D4AF37]">
                <Code2 className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                {profile.introTitle}
              </h3>
            </div>
            <div
              className="tiptap-content text-sm sm:text-base text-zinc-700 dark:text-zinc-300"
              dangerouslySetInnerHTML={{ __html: profile.introBody }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6 rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-8 flex flex-col justify-between space-y-5 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#D4AF37]">
                  <Layers className="h-4 w-4" />
                </span>
                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                  {profile.expertiseTitle}
                </h3>
              </div>
              <div
                className="tiptap-content text-sm sm:text-base text-zinc-700 dark:text-zinc-300"
                dangerouslySetInnerHTML={{ __html: profile.expertiseBody }}
              />
            </div>

            {profile.expertisePoints.length > 0 && (
              <ul className="space-y-2.5 border-t border-zinc-100 dark:border-zinc-800/80 pt-5">
                {profile.expertisePoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-zinc-300 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-[#18181c] dark:text-white">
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
            className="lg:col-span-6 rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-8 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#D4AF37]">
                <Briefcase className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                Professional Experience
              </h3>
            </div>

            <div className="space-y-6">
              {profile.experiences.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative border-l border-zinc-200 dark:border-zinc-800 pl-5 space-y-2.5"
                >
                  <span className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-zinc-950 dark:bg-white" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-semibold text-zinc-950 dark:text-white">
                      {exp.role}
                    </h4>
                    {exp.duration && (
                      <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-800 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-200">
                        {exp.duration}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                    {exp.company}
                  </p>
                  {exp.summary && (
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {exp.summary}
                    </p>
                  )}
                  {exp.highlights.length > 0 && (
                    <ul className="pt-1 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc list-inside">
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
            className="lg:col-span-6 rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-8 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#D4AF37]">
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                Education &amp; Qualifications
              </h3>
            </div>

            <div className="space-y-5">
              {profile.qualifications.map((qual, idx) => (
                <div
                  key={idx}
                  className="relative border-l border-zinc-200 dark:border-zinc-800 pl-5 space-y-1"
                >
                  <span className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-zinc-400 dark:bg-zinc-400" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm sm:text-base font-semibold text-zinc-950 dark:text-white">
                      {qual.title}
                    </h4>
                    {qual.year && (
                      <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-300">
                        {qual.year}
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {qual.institution}
                  </p>
                  {qual.location && (
                    <p className="text-xs text-zinc-500">{qual.location}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bento Row 3: Personal Quick Details */}
        {profile.personalDetails.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-7 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#D4AF37]">
                <User className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                Developer Snapshot
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {profile.personalDetails.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-200/80 bg-zinc-50 px-4 py-3.5 transition hover:border-zinc-400 dark:border-zinc-800/90 dark:bg-[#16161a] dark:hover:border-zinc-600 gold:border-[#D4AF37]/20 gold:bg-[#15130E] gold:hover:border-[#D4AF37]/50"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {item.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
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
