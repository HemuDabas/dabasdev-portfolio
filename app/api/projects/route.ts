import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readLocalStore, writeLocalStore } from "@/lib/local-store";
import { Project } from "@/lib/models/Project";
import { connectToDatabase } from "@/lib/mongodb";
import { getPortfolioData } from "@/lib/seed";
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

function revalidateProjectPaths(slug: string) {
  revalidatePath("/");
  revalidatePath("/portfolio");
  revalidatePath(`/projects/${slug}`);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const wantAll = searchParams.get("all") === "true";
  const authed = wantAll ? await isAdminAuthenticated() : false;

  const data = await getPortfolioData({ includeUnpublished: authed });
  return NextResponse.json({
    projects: data.projects,
    dbConnected: data.dbConnected,
    dbConfigured: data.dbConfigured,
  });
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<ProjectData>;
    if (!body.title?.trim()) {
      return NextResponse.json(
        { error: "Project title is required." },
        { status: 400 }
      );
    }

    const baseSlug = slugify(body.slug?.trim() || body.title);
    const conn = await connectToDatabase();

    if (!conn) {
      const store = await readLocalStore();
      let uniqueSlug = baseSlug;
      let counter = 2;
      while (store.projects.some((p) => p.slug === uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${counter}`;
        counter += 1;
      }

      const created: ProjectData = {
        _id: `local-${Date.now()}`,
        title: body.title.trim(),
        slug: uniqueSlug,
        shortDescription: body.shortDescription?.trim() || "",
        content: body.content || "",
        coverImage: body.coverImage?.trim() || "/1.png",
        galleryImages: Array.isArray(body.galleryImages)
          ? body.galleryImages
          : [],
        liveUrl: body.liveUrl?.trim() || "",
        githubUrl: body.githubUrl?.trim() || "",
        techStack: Array.isArray(body.techStack) ? body.techStack : [],
        category: body.category?.trim() || "Web App",
        featured: Boolean(body.featured),
        published: body.published !== false,
        order:
          typeof body.order === "number"
            ? body.order
            : store.projects.length + 1,
      };

      await writeLocalStore({
        ...store,
        projects: [...store.projects, created],
      });

      revalidateProjectPaths(created.slug);
      return NextResponse.json(
        { project: created, storage: "local" },
        { status: 201 }
      );
    }

    let uniqueSlug = baseSlug;
    let counter = 2;
    while (await Project.exists({ slug: uniqueSlug })) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const count = await Project.countDocuments();

    const created = await Project.create({
      title: body.title.trim(),
      slug: uniqueSlug,
      shortDescription: body.shortDescription?.trim() || "",
      content: body.content || "",
      coverImage: body.coverImage?.trim() || "/1.png",
      galleryImages: Array.isArray(body.galleryImages)
        ? body.galleryImages
        : [],
      liveUrl: body.liveUrl?.trim() || "",
      githubUrl: body.githubUrl?.trim() || "",
      techStack: Array.isArray(body.techStack) ? body.techStack : [],
      category: body.category?.trim() || "Web App",
      featured: Boolean(body.featured),
      published: body.published !== false,
      order: typeof body.order === "number" ? body.order : count + 1,
    });

    revalidateProjectPaths(created.slug);
    return NextResponse.json(
      { project: created.toObject(), storage: "mongodb" },
      { status: 201 }
    );
  } catch (err) {
    console.error("Create project error:", err);
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 500 }
    );
  }
}
