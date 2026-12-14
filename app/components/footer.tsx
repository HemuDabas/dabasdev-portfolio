"use client";

import Link from "next/link";
import { FaGithub, FaGlobe, FaLinkedin, FaTwitter } from "react-icons/fa";
import {
  ArrowUpRight,
  FileText,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from "lucide-react";
import { DEFAULT_SITE_PROFILE } from "@/lib/default-data";
import type { ResumeLinkItem, SiteProfileData } from "@/lib/types";

interface FooterProps {
  profile?: SiteProfileData;
}

function getSocialIcon(platform: string) {
  const lower = platform.toLowerCase();
  if (lower.includes("github")) return <FaGithub />;
  if (lower.includes("linkedin")) return <FaLinkedin />;
  if (lower.includes("twitter") || lower === "x") return <FaTwitter />;
  return <FaGlobe />;
}

export default function Footer({ profile = DEFAULT_SITE_PROFILE }: FooterProps) {
  const resumeList: ResumeLinkItem[] = [
    ...(profile.resumeLinks || []).filter((r) => r.url?.trim()),
    ...(profile.resumeUrl?.trim() &&
    !(profile.resumeLinks || []).some((r) => r.url === profile.resumeUrl)
      ? [{ label: "Resume", url: profile.resumeUrl }]
      : []),
  ];

  return (
    <footer id="contact" className="px-4 sm:px-6 pt-12 pb-12">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Bento Contact Callout Card */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-10 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] dark:shadow-2xl gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 gold:text-[#D4AF37]">
                05 // Contact
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {profile.contactHeading}
              </h2>
              {profile.contactSubheading && (
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {profile.contactSubheading}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 gold:bg-[#D4AF37] gold:text-black gold:hover:bg-[#E5C158] transition"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
                {profile.phone && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono dark:border-zinc-800 dark:bg-[#16161a] gold:border-[#D4AF37]/20 gold:bg-[#15130E]">
                    <Phone className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 gold:text-[#D4AF37]" />
                    {profile.phone}
                  </span>
                )}
                {profile.location && (
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 dark:border-zinc-800 dark:bg-[#16161a] gold:border-[#D4AF37]/20 gold:bg-[#15130E]">
                    <MapPin className="h-3.5 w-3.5 text-zinc-400 dark:text-zinc-500 gold:text-[#D4AF37]" />
                    {profile.location}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bento Metadata Strip */}
        <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                {profile.brandLogo ? (
                  <span className="inline-flex h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 dark:border-zinc-700 gold:border-[#D4AF37]/50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={profile.brandLogo}
                      alt={profile.brandName}
                      className="h-full w-full object-cover"
                    />
                  </span>
                ) : (
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-950 dark:border-zinc-700 dark:bg-[#18181c] dark:text-white">
                    <Terminal className="h-4 w-4" />
                  </span>
                )}
                <div>
                  <span className="block font-bold text-sm tracking-wide text-zinc-950 dark:text-white gold:text-[#F3D27A]">
                    {profile.brandName}
                  </span>
                  {profile.brandSubtitle && (
                    <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">
                      {profile.brandSubtitle}
                    </span>
                  )}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {profile.footerBio}
              </p>
            </div>

            {/* Links & Resumes */}
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 gold:text-[#D4AF37]">
                Navigation
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <Link
                  href="/#portfolio"
                  className="hover:text-zinc-950 dark:hover:text-white gold:hover:text-[#F3D27A] transition"
                >
                  Projects
                </Link>
                <Link
                  href="/#skills"
                  className="hover:text-zinc-950 dark:hover:text-white gold:hover:text-[#F3D27A] transition"
                >
                  Architecture
                </Link>
                <Link
                  href="/#about"
                  className="hover:text-zinc-950 dark:hover:text-white gold:hover:text-[#F3D27A] transition"
                >
                  About
                </Link>
              </div>

              {resumeList.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-2">
                  {resumeList.map((r, idx) => (
                    <a
                      key={idx}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-800 hover:border-zinc-400 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#F3D27A] transition"
                    >
                      <FileText className="h-3 w-3" />
                      {r.label || "Resume"}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Socials */}
            <div className="space-y-2.5 md:text-right">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 gold:text-[#D4AF37]">
                Profiles
              </p>
              <div className="flex flex-wrap md:justify-end gap-2">
                {profile.socialLinks.map((social, idx) => (
                  <a
                    key={`${social.platform}-${idx}`}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.platform}
                    title={social.platform}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white gold:border-[#D4AF37]/25 gold:bg-[#15130E] gold:text-[#E5C158] gold:hover:border-[#D4AF37] transition"
                  >
                    {getSocialIcon(social.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800/80 gold:border-[#D4AF37]/20 pt-5 text-xs text-zinc-500">
            <p>
              &copy; {new Date().getFullYear()} {profile.copyrightName}. All
              rights reserved.
            </p>
            <p className="font-mono">
              {profile.brandName} · Next.js + MongoDB
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
