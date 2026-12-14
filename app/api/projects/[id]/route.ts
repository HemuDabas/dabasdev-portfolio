import mongoose from "mongoose";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readLocalStore, writeLocalStore } from "@/lib/local-store";
import { Project } from "@/lib/models/Project";
import { connectToDatabase } from "@/lib/mongodb";
import type { ProjectData } from "@/lib/types";

function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "project"
  );
}

function revalidateProjectPaths(slug: string, oldSlug?: string) {
  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath(`/projects/${slug}`);
  if (oldSlug && oldSlug !== slug) {
    revalidatePath(`/projects/${oldSlug}`);
  }
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const conn = await connectToDatabase();
  if (!conn) {
    const store = await readLocalStore();
    const project = store.projects.find((p) => p._id === id || p.slug === id);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ project });
  }

  const query = mongoose.Types.ObjectId.isValid(id)
    ? { _id: id }
    : { slug: id };
  const project = await Project.findOne(query).lean();

  if (!project) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  return NextResponse.json({ project });
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const body = (await request.json()) as Partial<ProjectData>;
    const conn = await connectToDatabase();

    if (!conn) {
      const store = await readLocalStore();
      const idx = store.projects.findIndex(
        (p) => p._id === id || p.slug === id
      );
      if (idx === -1) {
        return NextResponse.json(
          { error: "Project not found" },
          { status: 404 }
        );
      }

      const existing = store.projects[idx];
      const oldSlug = existing.slug;
      let nextSlug = existing.slug;

      if (body.slug && slugify(body.slug) !== existing.slug) {
        const candidate = slugify(body.slug);
        const conflict = store.projects.some(
          (p, pIdx) => pIdx !== idx && p.slug === candidate
        );
        nextSlug = conflict ? `${candidate}-${Date.now()}` : candidate;
      }

      const updated: ProjectData = {
        ...existing,
        title: typeof body.title === "string" ? body.title.trim() : existing.title,
        slug: nextSlug,
        shortDescription:
          typeof body.shortDescription === "string"
            ? body.shortDescription.trim()
            : existing.shortDescription,
        content:
          typeof body.content === "string" ? body.content : existing.content,
        coverImage:
          typeof body.coverImage === "string"
            ? body.coverImage.trim() || "/1.png"
            : existing.coverImage,
        galleryImages: Array.isArray(body.galleryImages)
          ? body.galleryImages
          : existing.galleryImages,
        liveUrl:
          typeof body.liveUrl === "string"
            ? body.liveUrl.trim()
            : existing.liveUrl,
        githubUrl:
          typeof body.githubUrl === "string"
            ? body.githubUrl.trim()
            : existing.githubUrl,
        techStack: Array.isArray(body.techStack)
          ? body.techStack
          : existing.techStack,
        category:
          typeof body.category === "string"
            ? body.category.trim() || "Web App"
            : existing.category,
        featured:
          typeof body.featured === "boolean" ? body.featured : existing.featured,
        published:
          typeof body.published === "boolean"
            ? body.published
            : existing.published,
        order:
          typeof body.order === "number" ? body.order : existing.order,
      };

      const nextProjects = [...store.projects];
      nextProjects[idx] = updated;
      await writeLocalStore({ ...store, projects: nextProjects });

      revalidateProjectPaths(updated.slug, oldSlug);
      return NextResponse.json({ project: updated, storage: "local" });
    }

    const query = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id }
      : { slug: id };
    const existing = await Project.findOne(query);
    if (!existing) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const oldSlug = existing.slug;

    if (body.slug && slugify(body.slug) !== existing.slug) {
      const candidate = slugify(body.slug);
      const conflict = await Project.exists({
        slug: candidate,
        _id: { $ne: existing._id },
      });
      existing.slug = conflict ? `${candidate}-${Date.now()}` : candidate;
    }

    if (typeof body.title === "string") existing.title = body.title.trim();
    if (typeof body.shortDescription === "string")
      existing.shortDescription = body.shortDescription.trim();
    if (typeof body.content === "string") existing.content = body.content;
    if (typeof body.coverImage === "string")
      existing.coverImage = body.coverImage.trim() || "/1.png";
    if (Array.isArray(body.galleryImages))
      existing.galleryImages = body.galleryImages;
    if (typeof body.liveUrl === "string") existing.liveUrl = body.liveUrl.trim();
    if (typeof body.githubUrl === "string")
      existing.githubUrl = body.githubUrl.trim();
    if (Array.isArray(body.techStack)) existing.techStack = body.techStack;
    if (typeof body.category === "string")
      existing.category = body.category.trim() || "Web App";
    if (typeof body.featured === "boolean") existing.featured = body.featured;
    if (typeof body.published === "boolean") existing.published = body.published;
    if (typeof body.order === "number") existing.order = body.order;

    await existing.save();

    revalidateProjectPaths(existing.slug, oldSlug);
    return NextResponse.json({
      project: existing.toObject(),
      storage: "mongodb",
    });
  } catch (err) {
    console.error("Update project error:", err);
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const conn = await connectToDatabase();

  if (!conn) {
    const store = await readLocalStore();
    const target = store.projects.find((p) => p._id === id || p.slug === id);
    if (!target) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    const remaining = store.projects.filter(
      (p) => p._id !== id && p.slug !== id
    );
    await writeLocalStore({ ...store, projects: remaining });
    revalidateProjectPaths(target.slug);
    return NextResponse.json({ deleted: true, storage: "local" });
  }

  const query = mongoose.Types.ObjectId.isValid(id)
    ? { _id: id }
    : { slug: id };
  const deleted = await Project.findOneAndDelete(query);
  if (!deleted) {
    return NextResponse.json({ error: "Project not found" }, { status: 404 });
  }

  revalidateProjectPaths(deleted.slug);
  return NextResponse.json({ deleted: true, storage: "mongodb" });
}
