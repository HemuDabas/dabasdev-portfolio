import { DEFAULT_SITE_PROFILE } from "./default-data";
import { readLocalStore } from "./local-store";
import { Project } from "./models/Project";
import { SiteProfile } from "./models/SiteProfile";
import { connectToDatabase, isMongoConfigured } from "./mongodb";
import type { ProjectData, SiteProfileData } from "./types";

function serializeDoc<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export async function ensureSeeded(): Promise<boolean> {
  const conn = await connectToDatabase();
  if (!conn) return false;

  const profileCount = await SiteProfile.countDocuments();
  if (profileCount === 0) {
    const local = await readLocalStore();
    await SiteProfile.create(local.profile);
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    const local = await readLocalStore();
    const cleaned = local.projects.map(({ _id, ...rest }) => {
      void _id;
      return rest;
    });
    await Project.insertMany(cleaned);
  }

  return true;
}

export async function getPortfolioData(options?: {
  includeUnpublished?: boolean;
}): Promise<{
  profile: SiteProfileData;
  projects: ProjectData[];
  dbConnected: boolean;
  dbConfigured: boolean;
}> {
  const dbConfigured = isMongoConfigured();

  try {
    const seeded = await ensureSeeded();
    if (!seeded) {
      const local = await readLocalStore();
      const projects = options?.includeUnpublished
        ? local.projects
        : local.projects.filter((p) => p.published !== false);

      return {
        profile: local.profile,
        projects: [...projects].sort((a, b) => a.order - b.order),
        dbConnected: false,
        dbConfigured,
      };
    }

    const profileDoc = await SiteProfile.findOne().lean();
    const projectFilter = options?.includeUnpublished
      ? {}
      : { published: { $ne: false } };
    const projectDocs = await Project.find(projectFilter)
      .sort({ order: 1, createdAt: -1 })
      .lean();

    const mergedProfile: SiteProfileData = profileDoc
      ? {
          ...DEFAULT_SITE_PROFILE,
          ...serializeDoc<SiteProfileData>(profileDoc),
        }
      : DEFAULT_SITE_PROFILE;

    return {
      profile: mergedProfile,
      projects: serializeDoc<ProjectData[]>(projectDocs),
      dbConnected: true,
      dbConfigured,
    };
  } catch (err) {
    console.error("Failed to fetch portfolio data:", err);
    const local = await readLocalStore();
    return {
      profile: local.profile,
      projects: options?.includeUnpublished
        ? local.projects
        : local.projects.filter((p) => p.published !== false),
      dbConnected: false,
      dbConfigured,
    };
  }
}

export async function getProjectBySlug(
  slug: string
): Promise<{ project: ProjectData | null; profile: SiteProfileData }> {
  try {
    const seeded = await ensureSeeded();
    if (!seeded) {
      const local = await readLocalStore();
      return {
        project: local.projects.find((p) => p.slug === slug) ?? null,
        profile: local.profile,
      };
    }

    const [projectDoc, profileDoc] = await Promise.all([
      Project.findOne({ slug }).lean(),
      SiteProfile.findOne().lean(),
    ]);

    return {
      project: projectDoc ? serializeDoc<ProjectData>(projectDoc) : null,
      profile: profileDoc
        ? {
            ...DEFAULT_SITE_PROFILE,
            ...serializeDoc<SiteProfileData>(profileDoc),
          }
        : DEFAULT_SITE_PROFILE,
    };
  } catch (err) {
    console.error("Failed to load project by slug:", err);
    const local = await readLocalStore();
    return {
      project: local.projects.find((p) => p.slug === slug) ?? null,
      profile: local.profile,
    };
  }
}
