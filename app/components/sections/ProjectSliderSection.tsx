"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import type { ProjectData, SiteProfileData } from "@/lib/types";

interface ProjectSliderSectionProps {
  profile: SiteProfileData;
  projects: ProjectData[];
}

interface ResolvedSlide {
  id: string;
  title: string;
  tag: string;
  overview: string;
  image: string;
  href: string;
  liveUrl: string;
}

const SLIDE_INTERVAL_MS = 3500;

export default function ProjectSliderSection({
  profile,
  projects,
}: ProjectSliderSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isHovered, setIsHovered] = useState(false);
  const [manualPause, setManualPause] = useState(false);

  const projectBySlug = useMemo(() => {
    const map = new Map<string, ProjectData>();
    for (const p of projects) {
      if (p.slug) map.set(p.slug, p);
    }
    return map;
  }, [projects]);

  const slides: ResolvedSlide[] = useMemo(() => {
    const customSlides = (profile.projectSlider || []).filter(
      (s) => s.image && s.image.trim() !== ""
    );

    if (customSlides.length > 0) {
      return customSlides.map((s, idx) => {
        const linked = s.projectSlug
          ? projectBySlug.get(s.projectSlug)
          : undefined;
        return {
          id: `custom-${idx}-${s.image}`,
          title: s.title || linked?.title || `Project Slide ${idx + 1}`,
          tag: s.tag || linked?.category || "Recent Project",
          overview:
            s.overview ||
            linked?.shortDescription ||
            "Explore the full case study, architecture highlights, and live preview.",
          image: s.image,
          href: linked
            ? `/projects/${linked.slug}`
            : s.projectSlug
            ? `/projects/${s.projectSlug}`
            : "/#portfolio",
          liveUrl: s.liveUrl || linked?.liveUrl || "",
        };
      });
    }

    const autoSlides: ResolvedSlide[] = [];
    for (const p of projects) {
      if (p.coverImage) {
        autoSlides.push({
          id: `proj-${p.slug}-cover`,
          title: p.title,
          tag: p.category || "Recent Project",
          overview:
            p.shortDescription ||
            "Explore the full case study, architecture highlights, and live preview.",
          image: p.coverImage,
          href: `/projects/${p.slug}`,
          liveUrl: p.liveUrl || "",
        });
      }
      for (const [gIdx, img] of (p.galleryImages || []).entries()) {
        if (img && img.trim()) {
          autoSlides.push({
            id: `proj-${p.slug}-gal-${gIdx}`,
            title: `${p.title} — Screen ${gIdx + 2}`,
            tag: p.category || "Page Overview",
            overview:
              p.shortDescription ||
              "Explore the full case study, architecture highlights, and live preview.",
            image: img,
            href: `/projects/${p.slug}`,
            liveUrl: p.liveUrl || "",
          });
        }
      }
    }
    return autoSlides;
  }, [profile.projectSlider, projects, projectBySlug]);

  useEffect(() => {
    const updateViewport = () => {
      const w = window.innerWidth;
      setCardsPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  const maxIndex = Math.max(0, slides.length - cardsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const effectivePaused = isHovered || manualPause;

  useEffect(() => {
    if (effectivePaused || maxIndex <= 0) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [effectivePaused, maxIndex]);

  if (slides.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section id="showcase" className="px-4 sm:px-6 py-12">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Clean Header & Simple Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 gold:text-[#D4AF37]">
              03 // Live Project Showcase
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {profile.sliderHeading || "Recent & Active Projects"}
            </h2>
            <div className="h-[3px] w-14 rounded-full bg-gradient-to-r from-zinc-950 via-zinc-500 to-zinc-200 dark:from-white dark:via-zinc-500 dark:to-zinc-800 gold:from-[#D4AF37] gold:to-[#F3D27A]" />
            {profile.sliderSubtitle && (
              <p className="pt-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {profile.sliderSubtitle}
              </p>
            )}
          </div>

          {maxIndex > 0 && (
            <div className="flex items-center gap-2 self-start md:self-auto">
              <button
                type="button"
                onClick={() => setManualPause((p) => !p)}
                title={manualPause ? "Resume auto-slide" : "Pause auto-slide"}
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-2xs transition hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white gold:border-[#D4AF37]/30 gold:bg-[#0D0C09] gold:text-[#F3D27A]"
              >
                {effectivePaused ? (
                  <>
                    <Play className="h-3 w-3" />
                    <span>Paused</span>
                  </>
                ) : (
                  <>
                    <Pause className="h-3 w-3" />
                    <span>Auto</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/90 bg-white text-zinc-700 shadow-2xs transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950 gold:border-[#D4AF37]/30 gold:bg-[#0D0C09] gold:text-[#F3D27A] gold:hover:bg-[#D4AF37] gold:hover:text-black"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/90 bg-white text-zinc-700 shadow-2xs transition hover:border-zinc-950 hover:bg-zinc-950 hover:text-white dark:border-zinc-800 dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-white dark:hover:bg-white dark:hover:text-zinc-950 gold:border-[#D4AF37]/30 gold:bg-[#0D0C09] gold:text-[#F3D27A] gold:hover:bg-[#D4AF37] gold:hover:text-black"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Clean Multi-Card Auto-Slider (Zero Native Scrollbars) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="overflow-hidden"
        >
          <div
            className="-mx-2 flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(-${safeIndex * (100 / cardsPerView)}%)`,
            }}
          >
            {slides.map((slide) => {
              const isWorking = /working|progress|active|building/i.test(
                slide.tag
              );
              return (
                <div
                  key={slide.id}
                  className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-2"
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-white via-white to-zinc-100/70 shadow-sm transition duration-300 hover:border-zinc-400 hover:shadow-md dark:border-zinc-800/90 dark:from-[#15151a] dark:via-[#111114] dark:to-[#0b0b0e] dark:hover:border-zinc-600 gold:border-[#D4AF37]/25 gold:from-[#12100b] gold:to-[#090806] gold:hover:border-[#D4AF37]/60">
                    {/* Image Viewport + Hover Overview Overlay */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Hover Page Overview & View More Overlay */}
                      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/75 to-black/25 p-4 sm:p-5 text-white opacity-0 backdrop-blur-[1.5px] transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                        <div className="translate-y-2 space-y-2.5 transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
                          <p className="text-xs text-zinc-200 leading-relaxed line-clamp-2">
                            {slide.overview}
                          </p>
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              href={slide.href}
                              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-950 shadow-sm transition hover:bg-zinc-200"
                            >
                              <span>View More</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            {slide.liveUrl && (
                              <a
                                href={slide.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${slide.title} live preview`}
                                className="inline-flex items-center gap-1 rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white hover:text-zinc-950"
                              >
                                <span>Live</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Clean Compact Card Footer */}
                    <div className="flex flex-1 flex-col justify-between gap-2 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={slide.href} className="min-w-0 flex-1">
                          <h3 className="truncate text-sm font-semibold text-zinc-950 group-hover:underline underline-offset-4 dark:text-white">
                            {slide.title}
                          </h3>
                        </Link>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-700 dark:border-zinc-700 dark:bg-[#1a1a20] dark:text-zinc-300 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#F3D27A]">
                          {isWorking && (
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          )}
                          {slide.tag}
                        </span>
                      </div>

                      <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                        {slide.overview}
                      </p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Minimalist Indicator Dots */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-center gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-6 bg-zinc-950 dark:bg-white gold:bg-[#D4AF37]"
                      : "w-1.5 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-500"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
