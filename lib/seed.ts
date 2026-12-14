import { cache } from "react";
import { DEFAULT_SITE_PROFILE } from "./default-data";
import { readLocalStore } from "./local-store";
import { Project } from "./models/Project";
import { SiteProfile } from "./models/SiteProfile";
import { connectToDatabase, isMongoConfigured } from "./mongodb";
import type { ProjectData, SiteProfileData } from "./types";

declare global {
  var portfolioSeedVerified: boolean | undefined;
}

function serializeDoc<T>(doc: unknown): T {
  return JSON.parse(JSON.stringify(doc)) as T;
}

export async function ensureSeeded(): Promise<boolean> {
  const conn = await connectToDatabase();
  if (!conn) return false;

  if (global.portfolioSeedVerified) {
    return true;
  }

  const [profileCount, projectCount] = await Promise.all([
    SiteProfile.countDocuments(),
    Project.countDocuments(),
  ]);

  if (profileCount === 0) {
    const local = await readLocalStore();
    await SiteProfile.create(local.profile);
  }

  if (projectCount === 0) {
    const local = await readLocalStore();
    const cleaned = local.projects.map(({ _id, ...rest }) => {
      void _id;
      return rest;
    });
    await Project.insertMany(cleaned);
  }

  global.portfolioSeedVerified = true;
  return true;
}

const fetchPortfolioData = async (
  includeUnpublished: boolean
): Promise<{
  profile: SiteProfileData;
  projects: ProjectData[];
  dbConnected: boolean;
  dbConfigured: boolean;
}> => {
  const dbConfigured = isMongoConfigured();

  try {
    const seeded = await ensureSeeded();
    if (!seeded) {
      const local = await readLocalStore();
      const projects = includeUnpublished
        ? local.projects
        : local.projects.filter((p) => p.published !== false);

      return {
        profile: local.profile,
        projects: [...projects].sort((a, b) => a.order - b.order),
        dbConnected: false,
        dbConfigured,
      };
    }

    const projectFilter = includeUnpublished
      ? {}
      : { published: { $ne: false } };

    const [profileDoc, projectDocs] = await Promise.all([
      SiteProfile.findOne().lean(),
      Project.find(projectFilter).sort({ order: 1, createdAt: -1 }).lean(),
    ]);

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
      projects: includeUnpublished
        ? local.projects
        : local.projects.filter((p) => p.published !== false),
      dbConnected: false,
      dbConfigured,
    };
  }
};

const getCachedPortfolioData = cache(fetchPortfolioData);

export async function getPortfolioData(options?: {
  includeUnpublished?: boolean;
}): Promise<{
  profile: SiteProfileData;
  projects: ProjectData[];
  dbConnected: boolean;
  dbConfigured: boolean;
}> {
  return getCachedPortfolioData(Boolean(options?.includeUnpublished));
}

export const getProjectBySlug = cache(
  async (
    slug: string
  ): Promise<{ project: ProjectData | null; profile: SiteProfileData }> => {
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
);
