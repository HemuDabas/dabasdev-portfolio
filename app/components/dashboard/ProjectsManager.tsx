"use client";

import { useState } from "react";
import {
  ExternalLink,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Save,
  Star,
  Trash2,
  X,
} from "lucide-react";
import type { ProjectData } from "@/lib/types";
import TiptapEditor from "../editor/TiptapEditor";
import ImageField from "./ImageField";

interface ProjectsManagerProps {
  projects: ProjectData[];
  onProjectsChange: (projects: ProjectData[]) => void;
  onNotify: (msg: string, type?: "success" | "error") => void;
}

const EMPTY_PROJECT: ProjectData = {
  title: "",
  slug: "",
  shortDescription: "",
  content:
    "<h2>Overview</h2><p>Describe what you built, the architecture, and key outcomes.</p>",
  coverImage: "/1.png",
  galleryImages: [],
  liveUrl: "",
  githubUrl: "",
  techStack: ["Next.js", "React.js", "Tailwind CSS"],
  category: "Web App",
  featured: false,
  published: true,
  order: 0,
};

function getProjectKey(p: ProjectData): string {
  return p._id || p.slug;
}

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("/")
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export default function ProjectsManager({
  projects,
  onProjectsChange,
  onNotify,
}: ProjectsManagerProps) {
  const [selectedId, setSelectedId] = useState<string | "new">(
    projects[0] ? getProjectKey(projects[0]) : "new"
  );
  const [form, setForm] = useState<ProjectData>(
    projects[0]
      ? { ...projects[0] }
      : { ...EMPTY_PROJECT, order: projects.length + 1 }
  );
  const [techInput, setTechInput] = useState("");
  const [newProjectCategory, setNewProjectCategory] = useState("");
  const [customProjectCategories, setCustomProjectCategories] = useState<
    string[]
  >([]);
  const [saving, setSaving] = useState(false);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const selectProject = (project: ProjectData) => {
    setSelectedId(getProjectKey(project));
    setForm({ ...project });
    setTechInput("");
  };

  const startNewProject = () => {
    setSelectedId("new");
    setForm({
      ...EMPTY_PROJECT,
      order: projects.length + 1,
    });
    setTechInput("");
  };

  const addTechTag = () => {
    const clean = techInput.trim();
    if (!clean) return;
    if (!form.techStack.includes(clean)) {
      setForm({ ...form, techStack: [...form.techStack, clean] });
    }
    setTechInput("");
  };

  const removeTechTag = (tag: string) => {
    setForm({
      ...form,
      techStack: form.techStack.filter((t) => t !== tag),
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      onNotify("Project title is required.", "error");
      return;
    }

    // Automatically include any pending typed tag if user didn't click "Add Tag"
    const pendingTag = techInput.trim();
    const finalTechStack =
      pendingTag && !form.techStack.includes(pendingTag)
        ? [...form.techStack, pendingTag]
        : form.techStack;

    const payload: ProjectData = {
      ...form,
      title: form.title.trim(),
      slug: form.slug.trim(),
      category: form.category.trim() || "Web App",
      liveUrl: normalizeUrl(form.liveUrl),
      githubUrl: normalizeUrl(form.githubUrl),
      techStack: finalTechStack,
      galleryImages: (form.galleryImages || [])
        .map((g) => g.trim())
        .filter(Boolean),
    };

    setSaving(true);
    try {
      const isNew = selectedId === "new";
      const targetId = form._id || form.slug;
      const endpoint = isNew ? "/api/projects" : `/api/projects/${targetId}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        project?: ProjectData;
        error?: string;
      };

      if (!res.ok || !data.project) {
        onNotify(data.error || "Failed to save project.", "error");
        return;
      }

      const saved = data.project;
      const savedKey = getProjectKey(saved);
      const next = isNew
        ? [...projects, saved].sort((a, b) => a.order - b.order)
        : projects
            .map((p) =>
              getProjectKey(p) === selectedId || p.slug === saved.slug
                ? saved
                : p
            )
            .sort((a, b) => a.order - b.order);

      onProjectsChange(next);
      setSelectedId(savedKey);
      setForm(saved);
      setTechInput("");
      onNotify(
        isNew ? `Created & published "${saved.title}"!` : "Project changes saved!"
      );
    } catch {
      onNotify("Network error while saving project.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (target: ProjectData) => {
    const targetId = target._id || target.slug;
    if (!targetId) return;
    if (!window.confirm(`Delete "${target.title}" permanently?`)) return;

    const targetKey = getProjectKey(target);
    setDeletingKey(targetKey);
    try {
      const res = await fetch(`/api/projects/${targetId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        onNotify(data.error || "Failed to delete project.", "error");
        return;
      }

      const remaining = projects.filter((p) => getProjectKey(p) !== targetKey);
      onProjectsChange(remaining);

      if (selectedId === targetKey) {
        if (remaining[0]) {
          setSelectedId(getProjectKey(remaining[0]));
          setForm({ ...remaining[0] });
        } else {
          setSelectedId("new");
          setForm({ ...EMPTY_PROJECT, order: 1 });
        }
      }
      onNotify(`Deleted "${target.title}".`);
    } catch {
      onNotify("Network error while deleting project.", "error");
    } finally {
      setDeletingKey(null);
    }
  };

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.trim().toLowerCase())
  );

  const projectCategoryPresets = Array.from(
    new Set([
      "Web Platform",
      "Web App",
      "E-Commerce",
      "Editorial",
      "Business",
      "API / Backend",
      "Mobile",
      ...customProjectCategories,
      ...projects.map((p) => p.category).filter(Boolean),
      ...(form.category ? [form.category] : []),
    ])
  );

  const handleCreateProjectCategory = () => {
    const clean = newProjectCategory.trim();
    if (!clean) {
      onNotify("Enter a project category name.", "error");
      return;
    }
    setCustomProjectCategories((prev) =>
      prev.includes(clean) ? prev : [...prev, clean]
    );
    setForm({ ...form, category: clean });
    setNewProjectCategory("");
    onNotify(`Created & selected category "${clean}".`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 items-start">
      {/* Left Sidebar: Project List */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-zinc-900">
              Projects ({projects.length})
            </h2>
            <p className="text-xs text-zinc-500">Edit, delete, or add new</p>
          </div>
          <button
            type="button"
            onClick={startNewProject}
            className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 transition"
          >
            <Plus className="h-3.5 w-3.5" />
            New Project
          </button>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects..."
          className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
        />

        <div className="max-h-[62vh] overflow-y-auto space-y-2 pr-1">
          {filtered.map((project, idx) => {
            const key = getProjectKey(project);
            const active = selectedId !== "new" && key === selectedId;
            const isDeletingThis = deletingKey === key;

            return (
              <div
                key={key || idx}
                className={`flex items-center gap-2.5 rounded-xl border p-2.5 transition ${
                  active
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectProject(project)}
                  className="flex flex-1 min-w-0 items-center gap-2.5 text-left"
                >
                  <div className="h-11 w-14 shrink-0 overflow-hidden rounded-lg border border-zinc-200/30 bg-zinc-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.coverImage || "/1.png"}
                      alt={project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-semibold">
                        {project.title}
                      </span>
                      {project.featured && (
                        <Star
                          className={`h-3 w-3 shrink-0 ${
                            active
                              ? "fill-white text-white"
                              : "fill-zinc-900 text-zinc-900"
                          }`}
                        />
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[10px] opacity-75">
                      <span className="truncate">{project.category}</span>
                      <span>·</span>
                      <span>{project.published ? "Live" : "Draft"}</span>
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    title="Edit Project"
                    onClick={() => selectProject(project)}
                    className={`rounded-lg p-1.5 transition ${
                      active
                        ? "text-zinc-200 hover:bg-zinc-800 hover:text-white"
                        : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
                    }`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Delete Project"
                    disabled={isDeletingThis}
                    onClick={() => void handleDeleteProject(project)}
                    className={`rounded-lg p-1.5 transition disabled:opacity-40 ${
                      active
                        ? "text-red-300 hover:bg-red-950 hover:text-red-200"
                        : "text-zinc-400 hover:bg-red-50 hover:text-red-600"
                    }`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Project Editor Form */}
      <form
        onSubmit={(e) => void handleSave(e)}
        className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">
              {selectedId === "new"
                ? "Create New Project"
                : `Edit Project: ${form.title || "Untitled"}`}
            </h2>
            <p className="text-xs text-zinc-500">
              Changes appear live on your portfolio and project case-study page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedId !== "new" && form.slug && (
              <a
                href={`/projects/${form.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Preview
              </a>
            )}
            {selectedId !== "new" && (form._id || form.slug) && (
              <button
                type="button"
                disabled={deletingKey === getProjectKey(form)}
                onClick={() => void handleDeleteProject(form)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {deletingKey === getProjectKey(form) ? "Deleting..." : "Delete"}
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 disabled:opacity-50 transition"
            >
              <Save className="h-3.5 w-3.5" />
              {saving
                ? "Saving..."
                : selectedId === "new"
                ? "Publish Project"
                : "Save Changes"}
            </button>
          </div>
        </div>

        {/* Cover Image Picker */}
        <ImageField
          label="Project Cover Image"
          value={form.coverImage}
          onChange={(url) => setForm({ ...form, coverImage: url })}
          helperText="Upload, paste URL, or pick from library"
        />

        {/* Additional Gallery / Slider Screenshots */}
        <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-semibold text-zinc-900">
                Additional Page Screenshots (Gallery &amp; Auto-Slider)
              </h3>
              <p className="text-[11px] text-zinc-500">
                Extra page views shown on the project overview page and auto-slider.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  galleryImages: [...(form.galleryImages || []), ""],
                })
              }
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-100"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Screenshot
            </button>
          </div>

          {(form.galleryImages || []).length > 0 && (
            <div className="space-y-3">
              {(form.galleryImages || []).map((imgUrl, gIdx) => (
                <div
                  key={gIdx}
                  className="space-y-2 rounded-lg border border-zinc-200 bg-white p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-zinc-700">
                      Screenshot #{gIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          galleryImages: (form.galleryImages || []).filter(
                            (_, i) => i !== gIdx
                          ),
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                  <ImageField
                    label={`Page Screenshot #${gIdx + 1}`}
                    value={imgUrl}
                    onChange={(url) => {
                      const next = [...(form.galleryImages || [])];
                      next[gIdx] = url;
                      setForm({ ...form, galleryImages: next });
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Basic Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-700">
              Project Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. InfyVault"
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-700">
              URL Slug (auto-generated if empty)
            </label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="e.g. my-new-project"
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label className="block text-xs font-medium text-zinc-700">
              Category Selector &amp; Creator
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr_auto] gap-2 items-center">
              <select
                aria-label="Project category selector"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
              >
                {projectCategoryPresets.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={newProjectCategory}
                onChange={(e) => setNewProjectCategory(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleCreateProjectCategory();
                  }
                }}
                placeholder="Or create custom category (e.g. FinTech SaaS)..."
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
              />

              <button
                type="button"
                onClick={handleCreateProjectCategory}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-100 transition"
              >
                <Plus className="h-3.5 w-3.5" />
                Create &amp; Select
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-700">
              Display Order
            </label>
            <input
              type="number"
              value={form.order}
              onChange={(e) =>
                setForm({ ...form, order: Number(e.target.value) || 0 })
              }
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-700">
              Live Project URL
            </label>
            <input
              type="text"
              value={form.liveUrl}
              onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
              placeholder="https://example.com"
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <label className="block text-xs font-medium text-zinc-700">
              GitHub Repository URL (optional)
            </label>
            <input
              type="text"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              placeholder="https://github.com/username/repo"
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
            />
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setForm({ ...form, published: !form.published })}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
              form.published
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-300 bg-white text-zinc-600"
            }`}
          >
            {form.published ? (
              <Eye className="h-3.5 w-3.5" />
            ) : (
              <EyeOff className="h-3.5 w-3.5" />
            )}
            {form.published ? "Published on Site" : "Hidden Draft"}
          </button>

          <button
            type="button"
            onClick={() => setForm({ ...form, featured: !form.featured })}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition ${
              form.featured
                ? "border-zinc-900 bg-zinc-900 text-white"
                : "border-zinc-300 bg-white text-zinc-600"
            }`}
          >
            <Star className="h-3.5 w-3.5" />
            {form.featured ? "Featured Project" : "Standard Project"}
          </button>
        </div>

        {/* Short Description */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-zinc-700">
            Card Summary (shown on Portfolio grid)
          </label>
          <textarea
            rows={2}
            value={form.shortDescription}
            onChange={(e) =>
              setForm({ ...form, shortDescription: e.target.value })
            }
            placeholder="Concise 1-2 sentence overview of the project..."
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />
        </div>

        {/* Tech Stack Tags */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-zinc-700">
            Tech Stack Tags
          </label>
          <div className="flex flex-wrap gap-2">
            {form.techStack.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-800"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTechTag(tag)}
                  className="text-zinc-500 hover:text-zinc-900"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === ",") {
                  e.preventDefault();
                  addTechTag();
                }
              }}
              placeholder="Add tech (e.g. Next.js) and press Enter"
              className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
            />
            <button
              type="button"
              onClick={addTechTag}
              className="rounded-lg border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
            >
              Add Tag
            </button>
          </div>
        </div>

        {/* TipTap Rich Text Content */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-zinc-700">
            Detailed Case Study / Write-up (TipTap Rich Editor)
          </label>
          <TiptapEditor
            value={form.content}
            onChange={(html) => setForm({ ...form, content: html })}
          />
        </div>
      </form>
    </div>
  );
}
