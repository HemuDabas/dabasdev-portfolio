"use client";

import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Crown,
  Moon,
  Pencil,
  Plus,
  Save,
  Sun,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { CORE_HERO_TECH_STACK, getTechIcon } from "@/lib/tech-icons";
import type { HeroTechItem, SiteProfileData, ThemeMode } from "@/lib/types";
import { applyThemeToDom } from "../ThemeToggle";
import TiptapEditor from "../editor/TiptapEditor";
import IconPickerField from "./IconPickerField";
import ImageField from "./ImageField";

function getEffectiveHeroTechItems(profile: SiteProfileData): HeroTechItem[] {
  const explicit = (profile.heroTechStackItems || [])
    .filter((i) => i && i.name.trim() !== "")
    .map((i) => ({ name: i.name.trim(), icon: i.icon?.trim() || "" }));
  if (explicit.length > 0) return explicit;

  const cleaned = (profile.heroTechStack || []).map((t) => t.trim()).filter(Boolean);
  if (cleaned.length > 6) {
    return cleaned.map((name) => ({ name, icon: "" }));
  }

  const seen = new Set<string>();
  const merged: HeroTechItem[] = [];
  for (const name of [...CORE_HERO_TECH_STACK, ...cleaned]) {
    const key = name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push({ name, icon: "" });
    }
  }
  return merged;
}

type ProfileSection = "hero-about" | "experience" | "skills" | "contact";

interface ProfileManagerProps {
  profile: SiteProfileData;
  section: ProfileSection;
  onProfileChange: (updated: SiteProfileData) => void;
  onNotify: (msg: string, type?: "success" | "error") => void;
}

const inputCls =
  "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none";

export default function ProfileManager({
  profile,
  section,
  onProfileChange,
  onNotify,
}: ProfileManagerProps) {
  const [saving, setSaving] = useState(false);

  // Dedicated Add-Skill & Category Creator state
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillCategory, setNewSkillCategory] = useState("Full-Stack");
  const [newSkillPercent, setNewSkillPercent] = useState(85);
  const [newSkillIcon, setNewSkillIcon] = useState("");
  const [newCustomCategory, setNewCustomCategory] = useState("");
  const [editingSkillIdx, setEditingSkillIdx] = useState<number | null>(null);
  const [newHeroTechName, setNewHeroTechName] = useState("");
  const [newHeroTechIcon, setNewHeroTechIcon] = useState("");
  const [uploadingResumeIdx, setUploadingResumeIdx] = useState<number | null>(
    null
  );
  const resumePdfInputRef = useRef<HTMLInputElement>(null);
  const resumeTargetIdxRef = useRef<number | null>(null);

  const persistProfile = async (
    nextProfile: SiteProfileData,
    successMsg = "Changes saved!"
  ): Promise<boolean> => {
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
        onNotify(data.error || "Failed to save changes.", "error");
        return false;
      }
      onProfileChange(data.profile);
      onNotify(successMsg);
      return true;
    } catch {
      onNotify("Network error while saving settings.", "error");
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newSkillName.trim();
    if (!cleanName) {
      onNotify("Enter a skill name before adding.", "error");
      return;
    }

    const nextSkills = [
      ...profile.skills,
      {
        name: cleanName,
        category: newSkillCategory.trim() || "General",
        percentage: newSkillPercent,
        icon: newSkillIcon.trim(),
      },
    ];
    const nextProfile = { ...profile, skills: nextSkills };
    onProfileChange(nextProfile);

    const ok = await persistProfile(
      nextProfile,
      `Added "${cleanName}" to your portfolio!`
    );
    if (ok) {
      setNewSkillName("");
      setNewSkillPercent(85);
      setNewSkillIcon("");
    }
  };

  const handleDeleteSkill = async (idx: number) => {
    const target = profile.skills[idx];
    const nextSkills = profile.skills.filter((_, i) => i !== idx);
    const nextProfile = { ...profile, skills: nextSkills };
    onProfileChange(nextProfile);
    if (editingSkillIdx === idx) setEditingSkillIdx(null);
    await persistProfile(
      nextProfile,
      `Removed "${target?.name || "skill"}".`
    );
  };

  const availableSkillCategories = Array.from(
    new Set([
      "Full-Stack",
      "Frontend & UI",
      "Backend",
      "Database",
      "Language",
      "Design",
      "DevOps",
      ...(profile.skillCategories || []),
      ...profile.skills.map((s) => s.category).filter(Boolean),
    ])
  );

  const handleCreateSkillCategory = async () => {
    const clean = newCustomCategory.trim();
    if (!clean) {
      onNotify("Enter a category name to create.", "error");
      return;
    }
    const nextCats = Array.from(
      new Set([...(profile.skillCategories || availableSkillCategories), clean])
    );
    const nextProfile = { ...profile, skillCategories: nextCats };
    onProfileChange(nextProfile);
    setNewSkillCategory(clean);
    setNewCustomCategory("");
    await persistProfile(nextProfile, `Created category "${clean}"!`);
  };

  const handleResumePdfUpload = async (file: File) => {
    const idx = resumeTargetIdxRef.current;
    if (idx === null) return;
    setUploadingResumeIdx(idx);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        onNotify(data.error || "PDF upload failed.", "error");
        return;
      }
      const nextLinks = [...(profile.resumeLinks || [])];
      nextLinks[idx] = {
        label: nextLinks[idx]?.label || file.name.replace(/\.pdf$/i, ""),
        url: data.url,
      };
      onProfileChange({ ...profile, resumeLinks: nextLinks });
      onNotify("Resume PDF uploaded! Click Save Changes to publish.");
    } catch {
      onNotify("Network error while uploading resume.", "error");
    } finally {
      setUploadingResumeIdx(null);
      resumeTargetIdxRef.current = null;
    }
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">
            {section === "hero-about" && "Hero, Brand & About"}
            {section === "experience" &&
              "Experience, Qualifications & Personal Details"}
            {section === "skills" && "Skills & Architecture Matrix"}
            {section === "contact" && "Contact, Footer & Social Links"}
          </h2>
          <p className="text-xs text-zinc-500">
            Changes saved here update the live portfolio immediately.
          </p>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={() => void persistProfile(profile, "All changes saved!")}
          className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50 transition"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* SECTION 1: HERO & ABOUT */}
      {section === "hero-about" && (
        <div className="space-y-8">
          {/* Site Default Theme Selector */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Portfolio Default Theme
              </h3>
              <span className="text-xs text-zinc-500">
                Sets the default theme for visitors (visitors can also switch in navbar)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(
                [
                  {
                    id: "dark" as ThemeMode,
                    title: "Obsidian Dark",
                    desc: "Default matte black & silver",
                    icon: <Moon className="h-4 w-4" />,
                    previewCls: "bg-[#09090b] border-zinc-700 text-white",
                  },
                  {
                    id: "light" as ThemeMode,
                    title: "Light Studio",
                    desc: "Crisp white & charcoal",
                    icon: <Sun className="h-4 w-4" />,
                    previewCls: "bg-zinc-50 border-zinc-300 text-zinc-950",
                  },
                  {
                    id: "gold" as ThemeMode,
                    title: "Black & Gold",
                    desc: "Deep obsidian & luxury gold",
                    icon: <Crown className="h-4 w-4 text-[#D4AF37]" />,
                    previewCls:
                      "bg-[#070705] border-[#D4AF37] text-[#F3D27A]",
                  },
                ] as const
              ).map((t) => {
                const selected = (profile.defaultTheme || "dark") === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={async () => {
                      const next = { ...profile, defaultTheme: t.id };
                      onProfileChange(next);
                      applyThemeToDom(t.id);
                      await persistProfile(
                        next,
                        `Default theme set to ${t.title}!`
                      );
                    }}
                    className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                      selected
                        ? "border-zinc-900 ring-2 ring-zinc-900 bg-zinc-50"
                        : "border-zinc-200 bg-white hover:border-zinc-400"
                    }`}
                  >
                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${t.previewCls}`}
                    >
                      {t.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-900">
                        {t.title}
                      </p>
                      <p className="text-[11px] text-zinc-500 truncate">
                        {t.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-zinc-200" />

          {/* Brand Identity */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Brand Identity &amp; Logo
            </h3>
            <ImageField
              label="Brand Logo Image"
              value={profile.brandLogo || "/liontech-logo.jpg"}
              onChange={(url) =>
                onProfileChange({ ...profile, brandLogo: url })
              }
              aspect="square"
              helperText="Shown in Navbar & Footer"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={profile.brandName}
                  onChange={(e) =>
                    onProfileChange({ ...profile, brandName: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Brand Tagline / Subtitle
                </label>
                <input
                  type="text"
                  value={profile.brandSubtitle || ""}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      brandSubtitle: e.target.value,
                    })
                  }
                  placeholder="Insights for the Digital Age"
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          <hr className="border-zinc-200" />

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Hero Bento
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Hero Display Name
                </label>
                <input
                  type="text"
                  value={profile.heroGreeting}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      heroGreeting: e.target.value,
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Hero Role Title
                </label>
                <input
                  type="text"
                  value={profile.heroRole}
                  onChange={(e) =>
                    onProfileChange({ ...profile, heroRole: e.target.value })
                  }
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Availability Badge Text
                </label>
                <input
                  type="text"
                  value={profile.availabilityText || ""}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      availabilityText: e.target.value,
                    })
                  }
                  placeholder="Available for Work"
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Location / Timezone Metadata
                </label>
                <input
                  type="text"
                  value={profile.locationBadge || ""}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      locationBadge: e.target.value,
                    })
                  }
                  placeholder="Based in New Delhi, IN / UTC+5:30"
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Version Badge
                </label>
                <input
                  type="text"
                  value={profile.versionBadge || ""}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      versionBadge: e.target.value,
                    })
                  }
                  placeholder="v2.0.0"
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-zinc-700">
                    Resume / CV Links (paste URL or upload PDF)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      onProfileChange({
                        ...profile,
                        resumeLinks: [
                          ...(profile.resumeLinks || []),
                          { label: "Full-Stack Resume", url: "" },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Resume Link
                  </button>
                </div>

                <input
                  ref={resumePdfInputRef}
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) void handleResumePdfUpload(file);
                    e.target.value = "";
                  }}
                />

                <div className="space-y-2 pt-1">
                  {(profile.resumeLinks || []).length === 0 ? (
                    <p className="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-3 py-2.5 text-xs text-zinc-500">
                      No resume links added yet. Click &ldquo;Add Resume Link&rdquo; to attach a Google Drive link, external URL, or PDF.
                    </p>
                  ) : (
                    (profile.resumeLinks || []).map((item, idx) => (
                      <div
                        key={idx}
                        className="flex flex-wrap sm:flex-nowrap items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2.5"
                      >
                        <input
                          type="text"
                          placeholder="Label (e.g. Full-Stack CV)"
                          value={item.label}
                          onChange={(e) => {
                            const next = [...(profile.resumeLinks || [])];
                            next[idx] = { ...item, label: e.target.value };
                            onProfileChange({ ...profile, resumeLinks: next });
                          }}
                          className="w-full sm:w-44 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-900"
                        />
                        <input
                          type="text"
                          placeholder="https://drive.google.com/... or uploaded PDF"
                          value={item.url}
                          onChange={(e) => {
                            const next = [...(profile.resumeLinks || [])];
                            next[idx] = { ...item, url: e.target.value };
                            onProfileChange({ ...profile, resumeLinks: next });
                          }}
                          className="flex-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900"
                        />
                        <button
                          type="button"
                          disabled={uploadingResumeIdx === idx}
                          onClick={() => {
                            resumeTargetIdxRef.current = idx;
                            resumePdfInputRef.current?.click();
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100 disabled:opacity-50"
                        >
                          <Upload className="h-3 w-3" />
                          {uploadingResumeIdx === idx ? "Uploading..." : "PDF"}
                        </button>
                        <button
                          type="button"
                          title="Delete resume link"
                          onClick={() => {
                            const next = {
                              ...profile,
                              resumeLinks: (profile.resumeLinks || []).filter(
                                (_, i) => i !== idx
                              ),
                            };
                            onProfileChange(next);
                            void persistProfile(next, "Resume link removed.");
                          }}
                          className="p-1.5 text-zinc-400 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  Primary CTA Button Text
                </label>
                <input
                  type="text"
                  value={profile.heroPrimaryCta || ""}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      heroPrimaryCta: e.target.value,
                    })
                  }
                  placeholder="Get in Touch"
                  className={inputCls}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium text-zinc-700">
                  Bento Stat Tiles (2 cards below portrait)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[0, 1].map((idx) => {
                    const stat = profile.bentoStats?.[idx] || {
                      value: "",
                      label: "",
                    };
                    return (
                      <div
                        key={idx}
                        className="flex gap-2 rounded-lg border border-zinc-200 bg-zinc-50 p-2.5"
                      >
                        <input
                          type="text"
                          placeholder="Value (e.g. 1+ Yrs Prod)"
                          value={stat.value}
                          onChange={(e) => {
                            const next = [
                              ...(profile.bentoStats || [
                                { value: "", label: "" },
                                { value: "", label: "" },
                              ]),
                            ];
                            next[idx] = { ...stat, value: e.target.value };
                            onProfileChange({ ...profile, bentoStats: next });
                          }}
                          className="w-1/2 rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-900"
                        />
                        <input
                          type="text"
                          placeholder="Label"
                          value={stat.label}
                          onChange={(e) => {
                            const next = [
                              ...(profile.bentoStats || [
                                { value: "", label: "" },
                                { value: "", label: "" },
                              ]),
                            ];
                            next[idx] = { ...stat, label: e.target.value };
                            onProfileChange({ ...profile, bentoStats: next });
                          }}
                          className="w-1/2 rounded-md border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium text-zinc-700">
                  Hero Tagline
                </label>
                <textarea
                  rows={2}
                  value={profile.heroTagline}
                  onChange={(e) =>
                    onProfileChange({ ...profile, heroTagline: e.target.value })
                  }
                  className={inputCls}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium text-zinc-700">
                  Hero Tech Stack Matrix (comma separated — or manage icons in Skills tab)
                </label>
                <input
                  type="text"
                  value={getEffectiveHeroTechItems(profile)
                    .map((i) => i.name)
                    .join(", ")}
                  onChange={(e) => {
                    const existingMap = new Map(
                      getEffectiveHeroTechItems(profile).map((i) => [
                        i.name.toLowerCase(),
                        i.icon || "",
                      ])
                    );
                    const names = e.target.value
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    onProfileChange({
                      ...profile,
                      heroTechStack: names,
                      heroTechStackItems: names.map((name) => ({
                        name,
                        icon: existingMap.get(name.toLowerCase()) || "",
                      })),
                    });
                  }}
                  className={inputCls}
                />
              </div>
            </div>
          </div>

          <hr className="border-zinc-200" />

          <div className="space-y-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              About Section &amp; Profile Image
            </h3>

            <ImageField
              label="Profile Portrait Image"
              value={profile.profileImage}
              onChange={(url) =>
                onProfileChange({ ...profile, profileImage: url })
              }
              aspect="square"
              helperText="Shown in Hero Identity card"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  About Section Heading
                </label>
                <input
                  type="text"
                  value={profile.aboutHeading}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      aboutHeading: e.target.value,
                    })
                  }
                  className={inputCls}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-700">
                  About Subtitle
                </label>
                <input
                  type="text"
                  value={profile.aboutSubtitle}
                  onChange={(e) =>
                    onProfileChange({
                      ...profile,
                      aboutSubtitle: e.target.value,
                    })
                  }
                  className={inputCls}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-700">
                Intro Card Title
              </label>
              <input
                type="text"
                value={profile.introTitle}
                onChange={(e) =>
                  onProfileChange({ ...profile, introTitle: e.target.value })
                }
                className={inputCls}
              />
              <label className="block pt-1 text-xs font-medium text-zinc-700">
                Intro Content (TipTap Editor)
              </label>
              <TiptapEditor
                minHeight="160px"
                value={profile.introBody}
                onChange={(html) =>
                  onProfileChange({ ...profile, introBody: html })
                }
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-700">
                Expertise Card Title
              </label>
              <input
                type="text"
                value={profile.expertiseTitle}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    expertiseTitle: e.target.value,
                  })
                }
                className={inputCls}
              />
              <label className="block pt-1 text-xs font-medium text-zinc-700">
                Expertise Content (TipTap Editor)
              </label>
              <TiptapEditor
                minHeight="140px"
                value={profile.expertiseBody}
                onChange={(html) =>
                  onProfileChange({ ...profile, expertiseBody: html })
                }
              />
              <label className="block pt-2 text-xs font-medium text-zinc-700">
                Expertise Bullet Points (one per line)
              </label>
              <textarea
                rows={4}
                value={profile.expertisePoints.join("\n")}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    expertisePoints: e.target.value
                      .split("\n")
                      .map((l) => l.trim())
                      .filter(Boolean),
                  })
                }
                className={inputCls}
              />
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: EXPERIENCE & EDUCATION */}
      {section === "experience" && (
        <div className="space-y-8">
          {/* Experience */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Work Experience
              </h3>
              <button
                type="button"
                onClick={() =>
                  onProfileChange({
                    ...profile,
                    experiences: [
                      ...profile.experiences,
                      {
                        role: "Full-Stack Developer",
                        company: "",
                        duration: "",
                        summary: "",
                        highlights: [],
                      },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
              >
                <Plus className="h-3.5 w-3.5" /> Add Experience
              </button>
            </div>

            {profile.experiences.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 space-y-3"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-zinc-700">
                    Experience #{idx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        void persistProfile(profile, "Experience saved!")
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
                    >
                      <Save className="h-3 w-3" /> Save
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = {
                          ...profile,
                          experiences: profile.experiences.filter(
                            (_, i) => i !== idx
                          ),
                        };
                        onProfileChange(next);
                        void persistProfile(next, "Experience removed.");
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Role"
                    value={exp.role}
                    onChange={(e) => {
                      const next = [...profile.experiences];
                      next[idx] = { ...exp, role: e.target.value };
                      onProfileChange({ ...profile, experiences: next });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    value={exp.company}
                    onChange={(e) => {
                      const next = [...profile.experiences];
                      next[idx] = { ...exp, company: e.target.value };
                      onProfileChange({ ...profile, experiences: next });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Duration (e.g. 1 Year)"
                    value={exp.duration}
                    onChange={(e) => {
                      const next = [...profile.experiences];
                      next[idx] = { ...exp, duration: e.target.value };
                      onProfileChange({ ...profile, experiences: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Summary"
                  value={exp.summary}
                  onChange={(e) => {
                    const next = [...profile.experiences];
                    next[idx] = { ...exp, summary: e.target.value };
                    onProfileChange({ ...profile, experiences: next });
                  }}
                  className={inputCls}
                />
                <textarea
                  rows={3}
                  placeholder="Key highlights (one per line)"
                  value={exp.highlights.join("\n")}
                  onChange={(e) => {
                    const next = [...profile.experiences];
                    next[idx] = {
                      ...exp,
                      highlights: e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    onProfileChange({ ...profile, experiences: next });
                  }}
                  className={inputCls}
                />
              </div>
            ))}
          </div>

          <hr className="border-zinc-200" />

          {/* Qualifications */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Education &amp; Qualifications
              </h3>
              <button
                type="button"
                onClick={() =>
                  onProfileChange({
                    ...profile,
                    qualifications: [
                      {
                        title: "",
                        year: "",
                        institution: "",
                        location: "",
                      },
                      ...profile.qualifications,
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
              >
                <Plus className="h-3.5 w-3.5" /> Add Qualification
              </button>
            </div>

            {profile.qualifications.map((qual, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 space-y-3"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-zinc-700">
                    Qualification #{idx + 1}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() =>
                        void persistProfile(profile, "Qualification saved!")
                      }
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
                    >
                      <Save className="h-3 w-3" /> Save
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const next = {
                          ...profile,
                          qualifications: profile.qualifications.filter(
                            (_, i) => i !== idx
                          ),
                        };
                        onProfileChange(next);
                        void persistProfile(next, "Qualification removed.");
                      }}
                      className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-100"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Degree / Certificate"
                    value={qual.title}
                    onChange={(e) => {
                      const next = [...profile.qualifications];
                      next[idx] = { ...qual, title: e.target.value };
                      onProfileChange({ ...profile, qualifications: next });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Year (e.g. 2024)"
                    value={qual.year}
                    onChange={(e) => {
                      const next = [...profile.qualifications];
                      next[idx] = { ...qual, year: e.target.value };
                      onProfileChange({ ...profile, qualifications: next });
                    }}
                    className={inputCls}
                  />
                  <input
                    type="text"
                    placeholder="Institution"
                    value={qual.institution}
                    onChange={(e) => {
                      const next = [...profile.qualifications];
                      next[idx] = { ...qual, institution: e.target.value };
                      onProfileChange({ ...profile, qualifications: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Address / Location"
                  value={qual.location}
                  onChange={(e) => {
                    const next = [...profile.qualifications];
                    next[idx] = { ...qual, location: e.target.value };
                    onProfileChange({ ...profile, qualifications: next });
                  }}
                  className={inputCls}
                />
              </div>
            ))}
          </div>

          <hr className="border-zinc-200" />

          {/* Personal Details */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Developer Snapshot Cards
              </h3>
              <button
                type="button"
                onClick={() =>
                  onProfileChange({
                    ...profile,
                    personalDetails: [
                      ...profile.personalDetails,
                      { label: "", value: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
              >
                <Plus className="h-3.5 w-3.5" /> Add Field
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.personalDetails.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3"
                >
                  <input
                    type="text"
                    placeholder="Label"
                    value={item.label}
                    onChange={(e) => {
                      const next = [...profile.personalDetails];
                      next[idx] = { ...item, label: e.target.value };
                      onProfileChange({ ...profile, personalDetails: next });
                    }}
                    className="w-1/3 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-900"
                  />
                  <input
                    type="text"
                    placeholder="Value"
                    value={item.value}
                    onChange={(e) => {
                      const next = [...profile.personalDetails];
                      next[idx] = { ...item, value: e.target.value };
                      onProfileChange({ ...profile, personalDetails: next });
                    }}
                    className="flex-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900"
                  />
                  <button
                    type="button"
                    title="Delete field"
                    onClick={() => {
                      const next = {
                        ...profile,
                        personalDetails: profile.personalDetails.filter(
                          (_, i) => i !== idx
                        ),
                      };
                      onProfileChange(next);
                      void persistProfile(next, "Detail field removed.");
                    }}
                    className="p-1.5 text-zinc-400 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 3: SKILLS */}
      {section === "skills" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">
                Skills Heading
              </label>
              <input
                type="text"
                value={profile.skillsHeading}
                onChange={(e) =>
                  onProfileChange({ ...profile, skillsHeading: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">
                Skills Subtitle
              </label>
              <input
                type="text"
                value={profile.skillsSubtitle}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    skillsSubtitle: e.target.value,
                  })
                }
                className={inputCls}
              />
            </div>
          </div>

          {/* Hero Tech Stack Matrix Editor (Editable with Icon Selector & Upload) */}
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800">
                  Hero Tech Stack Matrix (With Custom Icon Selection &amp; Upload)
                </h3>
                <p className="text-[11px] text-zinc-500">
                  Controls the pill badges shown in the Hero Tech Stack card. Pick preset icons or upload your own SVG/PNG.
                </p>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  const items = getEffectiveHeroTechItems(profile);
                  void persistProfile(
                    {
                      ...profile,
                      heroTechStackItems: items,
                      heroTechStack: items.map((i) => i.name),
                    },
                    "Hero Tech Stack saved!"
                  );
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                Save Tech Stack
              </button>
            </div>

            {/* Add New Hero Tech Item */}
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                placeholder="Add tech (e.g. Docker, Redis, GraphQL)"
                value={newHeroTechName}
                onChange={(e) => setNewHeroTechName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    const clean = newHeroTechName.trim();
                    if (!clean) return;
                    const current = getEffectiveHeroTechItems(profile);
                    const nextItems = [
                      ...current,
                      { name: clean, icon: newHeroTechIcon },
                    ];
                    const nextProfile = {
                      ...profile,
                      heroTechStackItems: nextItems,
                      heroTechStack: nextItems.map((i) => i.name),
                    };
                    onProfileChange(nextProfile);
                    setNewHeroTechName("");
                    setNewHeroTechIcon("");
                  }
                }}
                className="flex-1 min-w-[200px] rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
              />

              <IconPickerField
                itemName={newHeroTechName || "Code"}
                value={newHeroTechIcon}
                onChange={setNewHeroTechIcon}
              />

              <button
                type="button"
                disabled={saving}
                onClick={async () => {
                  const clean = newHeroTechName.trim();
                  if (!clean) {
                    onNotify("Enter a technology name first.", "error");
                    return;
                  }
                  const current = getEffectiveHeroTechItems(profile);
                  const nextItems = [
                    ...current,
                    { name: clean, icon: newHeroTechIcon },
                  ];
                  const nextProfile = {
                    ...profile,
                    heroTechStackItems: nextItems,
                    heroTechStack: nextItems.map((i) => i.name),
                  };
                  onProfileChange(nextProfile);
                  const ok = await persistProfile(
                    nextProfile,
                    `Added "${clean}" to Hero Tech Stack!`
                  );
                  if (ok) {
                    setNewHeroTechName("");
                    setNewHeroTechIcon("");
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Tech
              </button>
            </div>

            {/* Editable Hero Tech Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {getEffectiveHeroTechItems(profile).map((item, hIdx, arr) => {
                const updateHeroItems = (nextItems: HeroTechItem[]) => {
                  onProfileChange({
                    ...profile,
                    heroTechStackItems: nextItems,
                    heroTechStack: nextItems.map((i) => i.name),
                  });
                };

                return (
                  <div
                    key={`${item.name}-${hIdx}`}
                    className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-2.5"
                  >
                    <IconPickerField
                      itemName={item.name}
                      value={item.icon || ""}
                      compact
                      onChange={(iconVal) => {
                        const copy = [...arr];
                        copy[hIdx] = { ...item, icon: iconVal };
                        updateHeroItems(copy);
                      }}
                    />

                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => {
                        const copy = [...arr];
                        copy[hIdx] = { ...item, name: e.target.value };
                        updateHeroItems(copy);
                      }}
                      className="min-w-0 flex-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs font-medium text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
                    />

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        disabled={hIdx === 0}
                        title="Move left/up"
                        onClick={() => {
                          const copy = [...arr];
                          const [moved] = copy.splice(hIdx, 1);
                          copy.splice(hIdx - 1, 0, moved);
                          updateHeroItems(copy);
                        }}
                        className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800 disabled:opacity-30"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        disabled={hIdx === arr.length - 1}
                        title="Move right/down"
                        onClick={() => {
                          const copy = [...arr];
                          const [moved] = copy.splice(hIdx, 1);
                          copy.splice(hIdx + 1, 0, moved);
                          updateHeroItems(copy);
                        }}
                        className="rounded p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-800 disabled:opacity-30"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        title="Delete tech"
                        onClick={() => {
                          const nextItems = arr.filter((_, i) => i !== hIdx);
                          const nextProfile = {
                            ...profile,
                            heroTechStackItems: nextItems,
                            heroTechStack: nextItems.map((i) => i.name),
                          };
                          onProfileChange(nextProfile);
                        }}
                        className="rounded p-1 text-zinc-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dedicated Add & Auto-Save New Skill Form */}
          <form
            onSubmit={(e) => void handleAddSkill(e)}
            className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-700">
                Add New Skill (Saves Directly to Portfolio)
              </h3>
              <span className="text-[11px] text-zinc-500">
                Select an icon or upload your own SVG/PNG
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_190px_160px_auto] gap-3 items-center">
              <input
                type="text"
                placeholder="Skill name (e.g. PostgreSQL, Docker, GraphQL)"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
              />

              <IconPickerField
                itemName={newSkillName || "Skill"}
                value={newSkillIcon}
                onChange={setNewSkillIcon}
              />

              {/* Category Selector */}
              <select
                aria-label="Skill category selector"
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
              >
                {availableSkillCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={newSkillPercent}
                  onChange={(e) => setNewSkillPercent(Number(e.target.value))}
                  className="w-full accent-zinc-900"
                />
                <span className="w-10 text-right font-mono text-xs font-semibold text-zinc-900">
                  {newSkillPercent}%
                </span>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50 transition"
              >
                <Plus className="h-3.5 w-3.5" />
                {saving ? "Adding..." : "Add Skill"}
              </button>
            </div>

            {/* Category Creator */}
            <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200/80 pt-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Category Creator:
              </span>
              <input
                type="text"
                placeholder="New category name (e.g. Cloud & Infra)"
                value={newCustomCategory}
                onChange={(e) => setNewCustomCategory(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    void handleCreateSkillCategory();
                  }
                }}
                className="flex-1 min-w-[200px] max-w-xs rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
              />
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleCreateSkillCategory()}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-100 disabled:opacity-50 transition"
              >
                <Plus className="h-3.5 w-3.5" />
                Create &amp; Select
              </button>
            </div>

            {/* Quick Category Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-zinc-500 mr-1">
                Categories:
              </span>
              {availableSkillCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNewSkillCategory(cat)}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition ${
                    newSkillCategory === cat
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </form>

          {/* Existing Skills List with Explicit Edit, Save & Delete */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Published Skills ({profile.skills.length})
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {profile.skills.map((skill, idx) => {
                const isEditing = editingSkillIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-xl border p-4 space-y-3 transition ${
                      isEditing
                        ? "border-zinc-900 bg-white shadow-sm"
                        : "border-zinc-200 bg-zinc-50/60"
                    }`}
                  >
                    {isEditing ? (
                      <>
                        <div className="flex flex-wrap items-center gap-2">
                          <IconPickerField
                            itemName={skill.name}
                            value={skill.icon || ""}
                            compact
                            onChange={(iconVal) => {
                              const next = [...profile.skills];
                              next[idx] = { ...skill, icon: iconVal };
                              onProfileChange({ ...profile, skills: next });
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Skill name"
                            value={skill.name}
                            onChange={(e) => {
                              const next = [...profile.skills];
                              next[idx] = { ...skill, name: e.target.value };
                              onProfileChange({ ...profile, skills: next });
                            }}
                            className="flex-1 min-w-[140px] rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium text-zinc-900"
                          />
                          <select
                            aria-label="Edit skill category"
                            value={skill.category}
                            onChange={(e) => {
                              const next = [...profile.skills];
                              next[idx] = {
                                ...skill,
                                category: e.target.value,
                              };
                              onProfileChange({ ...profile, skills: next });
                            }}
                            className="w-40 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs text-zinc-900"
                          >
                            {availableSkillCategories.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-center gap-3">
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={skill.percentage}
                            onChange={(e) => {
                              const next = [...profile.skills];
                              next[idx] = {
                                ...skill,
                                percentage: Number(e.target.value),
                              };
                              onProfileChange({ ...profile, skills: next });
                            }}
                            className="flex-1 accent-zinc-900"
                          />
                          <span className="w-10 text-right font-mono text-xs font-semibold text-zinc-900">
                            {skill.percentage}%
                          </span>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setEditingSkillIdx(null)}
                            className="inline-flex items-center gap-1 rounded-md border border-zinc-300 bg-white px-2.5 py-1 text-xs text-zinc-700 hover:bg-zinc-100"
                          >
                            <X className="h-3 w-3" /> Cancel
                          </button>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={async () => {
                              const ok = await persistProfile(
                                profile,
                                `Updated "${skill.name}"!`
                              );
                              if (ok) setEditingSkillIdx(null);
                            }}
                            className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-3 py-1 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
                          >
                            <Check className="h-3 w-3" /> Save
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white">
                              {getTechIcon(skill.name, "h-4 w-4", skill.icon)}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-zinc-900">
                                {skill.name || "Untitled Skill"}
                              </p>
                              <p className="text-[11px] font-mono uppercase text-zinc-500">
                                {skill.category || "General"} · {skill.percentage}%
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              title="Edit Skill"
                              onClick={() => setEditingSkillIdx(idx)}
                              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
                            >
                              <Pencil className="h-3 w-3" />
                              Edit
                            </button>
                            <button
                              type="button"
                              title="Delete Skill"
                              disabled={saving}
                              onClick={() => void handleDeleteSkill(idx)}
                              className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
                            >
                              <Trash2 className="h-3 w-3" />
                              Delete
                            </button>
                          </div>
                        </div>

                        <div className="h-1.5 w-full rounded-full bg-zinc-200 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-zinc-900"
                            style={{ width: `${skill.percentage}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 4: CONTACT & FOOTER */}
      {section === "contact" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">
                Portfolio Section Heading
              </label>
              <input
                type="text"
                value={profile.portfolioHeading}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    portfolioHeading: e.target.value,
                  })
                }
                className={inputCls}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">
                Portfolio Subtitle
              </label>
              <input
                type="text"
                value={profile.portfolioSubtitle}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    portfolioSubtitle: e.target.value,
                  })
                }
                className={inputCls}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">
                Contact Heading
              </label>
              <input
                type="text"
                value={profile.contactHeading}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    contactHeading: e.target.value,
                  })
                }
                className={inputCls}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">
                Contact Subheading
              </label>
              <input
                type="text"
                value={profile.contactSubheading}
                onChange={(e) =>
                  onProfileChange({
                    ...profile,
                    contactSubheading: e.target.value,
                  })
                }
                className={inputCls}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  onProfileChange({ ...profile, email: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">Phone</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) =>
                  onProfileChange({ ...profile, phone: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">
                Location
              </label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) =>
                  onProfileChange({ ...profile, location: e.target.value })
                }
                className={inputCls}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-700">
                Copyright Name
              </label>
              <input
                type="text"
                value={profile.copyrightName}
                onChange={(e) =>
                  onProfileChange({ ...profile, copyrightName: e.target.value })
                }
                className={inputCls}
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-medium text-zinc-700">
                Footer Bio
              </label>
              <textarea
                rows={2}
                value={profile.footerBio}
                onChange={(e) =>
                  onProfileChange({ ...profile, footerBio: e.target.value })
                }
                className={inputCls}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Social Links
              </h3>
              <button
                type="button"
                onClick={() =>
                  onProfileChange({
                    ...profile,
                    socialLinks: [
                      ...profile.socialLinks,
                      { platform: "GitHub", url: "https://" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50"
              >
                <Plus className="h-3.5 w-3.5" /> Add Social Link
              </button>
            </div>

            <div className="space-y-2">
              {profile.socialLinks.map((social, idx) => (
                <div
                  key={idx}
                  className="flex flex-wrap sm:flex-nowrap items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3"
                >
                  <input
                    type="text"
                    placeholder="Platform (GitHub, LinkedIn, Twitter)"
                    value={social.platform}
                    onChange={(e) => {
                      const next = [...profile.socialLinks];
                      next[idx] = { ...social, platform: e.target.value };
                      onProfileChange({ ...profile, socialLinks: next });
                    }}
                    className="w-full sm:w-44 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900"
                  />
                  <input
                    type="url"
                    placeholder="https://..."
                    value={social.url}
                    onChange={(e) => {
                      const next = [...profile.socialLinks];
                      next[idx] = { ...social, url: e.target.value };
                      onProfileChange({ ...profile, socialLinks: next });
                    }}
                    className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900"
                  />
                  <button
                    type="button"
                    title="Delete social link"
                    onClick={() => {
                      const next = {
                        ...profile,
                        socialLinks: profile.socialLinks.filter(
                          (_, i) => i !== idx
                        ),
                      };
                      onProfileChange(next);
                      void persistProfile(next, "Social link removed.");
                    }}
                    className="p-1.5 text-zinc-400 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
