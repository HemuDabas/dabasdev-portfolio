"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Images,
  Plus,
  RefreshCw,
  Save,
  Trash2,
} from "lucide-react";
import type {
  ProjectData,
  ProjectSliderItem,
  SiteProfileData,
} from "@/lib/types";
import ImageField from "./ImageField";

interface SliderManagerProps {
  profile: SiteProfileData;
  projects: ProjectData[];
  onProfileChange: (updated: SiteProfileData) => void;
  onNotify: (msg: string, type?: "success" | "error") => void;
}

const inputCls =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none";

function buildSlidesFromProjects(projects: ProjectData[]): ProjectSliderItem[] {
  const published = projects.filter((p) => p.published !== false);
  const result: ProjectSliderItem[] = [];
  for (const p of published) {
    if (p.coverImage) {
      result.push({
        title: p.title,
        tag: p.category || "Recent Project",
        overview: p.shortDescription || "",
        image: p.coverImage,
        projectSlug: p.slug,
        liveUrl: p.liveUrl || "",
      });
    }
    for (const [idx, img] of (p.galleryImages || []).entries()) {
      if (img && img.trim()) {
        result.push({
          title: `${p.title} — Screen ${idx + 2}`,
          tag: p.category || "Page Overview",
          overview: p.shortDescription || "",
          image: img,
          projectSlug: p.slug,
          liveUrl: p.liveUrl || "",
        });
      }
    }
  }
  return result;
}

export default function SliderManager({
  profile,
  projects,
  onProfileChange,
  onNotify,
}: SliderManagerProps) {
  const [saving, setSaving] = useState(false);

  const savedSlides = profile.projectSlider || [];
  const isUsingAutoDefaults = savedSlides.length === 0;
  const slides: ProjectSliderItem[] = isUsingAutoDefaults
    ? buildSlidesFromProjects(projects)
    : savedSlides;

  const updateSlides = (nextSlides: ProjectSliderItem[]) => {
    onProfileChange({
      ...profile,
      projectSlider: nextSlides,
    });
  };

  const persistSlider = async (nextProfile: SiteProfileData, msg: string) => {
    setSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextProfile),
      });
      const data = (await res.json()) as {
        profile?: SiteProfileData;
        error?: string;
      };
      if (!res.ok || !data.profile) {
        onNotify(data.error || "Failed to save carousel changes.", "error");
        return;
      }
      onProfileChange(data.profile);
      onNotify(msg);
    } catch {
      onNotify("Network error while saving carousel.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleAddSlide = () => {
    const firstProject = projects[0];
    const next: ProjectSliderItem = {
      title: firstProject ? `${firstProject.title} — Overview` : "New Project Slide",
      tag: firstProject?.category || "Recent Project",
      overview:
        firstProject?.shortDescription ||
        "Hover overview description for this project page.",
      image: firstProject?.coverImage || "/1.png",
      projectSlug: firstProject?.slug || "",
      liveUrl: firstProject?.liveUrl || "",
    };
    updateSlides([...slides, next]);
  };

  const handleSyncFromProjects = () => {
    const imported = buildSlidesFromProjects(projects);
    if (imported.length === 0) {
      onNotify("No published projects found to sync.", "error");
      return;
    }
    updateSlides(imported);
    onNotify(
      `Loaded ${imported.length} slides from your projects. Click Save Carousel to publish!`
    );
  };

  const handleMove = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    updateSlides(copy);
  };

  const handleDelete = (idx: number) => {
    updateSlides(slides.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            Recent Project Auto-Carousel
          </h2>
          <p className="text-xs text-zinc-500">
            Edit or upload carousel images, customize page overviews shown on hover, and link each slide to its project page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSyncFromProjects}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-100 transition"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Sync from Projects
          </button>

          <button
            type="button"
            onClick={handleAddSlide}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-50 transition"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Slide
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() =>
              void persistSlider(
                { ...profile, projectSlider: slides },
                "Project carousel saved and published!"
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50 transition"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Save Carousel"}
          </button>
        </div>
      </div>

      {isUsingAutoDefaults && slides.length > 0 && (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-xs text-zinc-600">
          Showing auto-loaded slides from your published projects. Edit any image, title, or overview below and click{" "}
          <strong className="text-zinc-900">Save Carousel</strong> to lock in your custom slides.
        </div>
      )}

      {/* Section Heading & Subtitle */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-700">
            Carousel Section Heading
          </label>
          <input
            type="text"
            value={profile.sliderHeading || ""}
            onChange={(e) =>
              onProfileChange({ ...profile, sliderHeading: e.target.value })
            }
            placeholder="Recent & Active Projects"
            className={inputCls}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-700">
            Carousel Section Subtitle
          </label>
          <input
            type="text"
            value={profile.sliderSubtitle || ""}
            onChange={(e) =>
              onProfileChange({ ...profile, sliderSubtitle: e.target.value })
            }
            placeholder="Live interface previews and page overviews..."
            className={inputCls}
          />
        </div>
      </div>

      {/* Slides List */}
      {slides.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50/60 p-8 text-center space-y-3">
          <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 text-zinc-700">
            <Images className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-zinc-900">
              No slides yet
            </p>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              Click <strong>Add Slide</strong> above to create a carousel slide and upload its image.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-700">
                  Slide #{idx + 1} {slide.title ? `— ${slide.title}` : ""}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => handleMove(idx, -1)}
                    title="Move up"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === slides.length - 1}
                    onClick={() => handleMove(idx, 1)}
                    title="Move down"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 disabled:opacity-40"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(idx)}
                    className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              </div>

              <ImageField
                label="Slide Image"
                value={slide.image}
                onChange={(url) => {
                  const next = [...slides];
                  next[idx] = { ...slide, image: url };
                  updateSlides(next);
                }}
                helperText="Upload, paste URL, or pick from library"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-700">
                    Slide / Page Title
                  </label>
                  <input
                    type="text"
                    value={slide.title}
                    onChange={(e) => {
                      const next = [...slides];
                      next[idx] = { ...slide, title: e.target.value };
                      updateSlides(next);
                    }}
                    placeholder="e.g. InfyVault — Analytics"
                    className={inputCls}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-700">
                    Badge Tag (e.g. Recent Project, Currently Working)
                  </label>
                  <input
                    type="text"
                    value={slide.tag}
                    onChange={(e) => {
                      const next = [...slides];
                      next[idx] = { ...slide, tag: e.target.value };
                      updateSlides(next);
                    }}
                    placeholder="Recent Project"
                    className={inputCls}
                  />
                  <div className="flex flex-wrap gap-1 pt-1">
                    {["Recent Project", "Currently Working", "Production Live"].map(
                      (preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            const next = [...slides];
                            next[idx] = { ...slide, tag: preset };
                            updateSlides(next);
                          }}
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-medium transition ${
                            slide.tag === preset
                              ? "border-zinc-900 bg-zinc-900 text-white"
                              : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                          }`}
                        >
                          {preset}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-700">
                    Linked Project Page (&quot;View More&quot;)
                  </label>
                  <select
                    aria-label="Linked project page"
                    value={slide.projectSlug}
                    onChange={(e) => {
                      const slug = e.target.value;
                      const matched = projects.find((p) => p.slug === slug);
                      const next = [...slides];
                      next[idx] = {
                        ...slide,
                        projectSlug: slug,
                        liveUrl: slide.liveUrl || matched?.liveUrl || "",
                        overview:
                          slide.overview || matched?.shortDescription || "",
                      };
                      updateSlides(next);
                    }}
                    className={inputCls}
                  >
                    <option value="">Portfolio Grid (#portfolio)</option>
                    {projects.map((p) => (
                      <option key={p._id || p.slug} value={p.slug}>
                        {p.title} (/projects/{p.slug})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-zinc-700">
                    Live Demo URL (optional)
                  </label>
                  <input
                    type="text"
                    value={slide.liveUrl || ""}
                    onChange={(e) => {
                      const next = [...slides];
                      next[idx] = { ...slide, liveUrl: e.target.value };
                      updateSlides(next);
                    }}
                    placeholder="https://..."
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-zinc-700">
                  Page Overview (shown when hovering over the slide)
                </label>
                <textarea
                  rows={2}
                  value={slide.overview}
                  onChange={(e) => {
                    const next = [...slides];
                    next[idx] = { ...slide, overview: e.target.value };
                    updateSlides(next);
                  }}
                  placeholder="Brief overview of what this page/screen showcases..."
                  className={inputCls}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
