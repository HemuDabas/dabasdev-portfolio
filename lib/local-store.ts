import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { DEFAULT_PROJECTS, DEFAULT_SITE_PROFILE } from "./default-data";
import type { ProjectData, SiteProfileData } from "./types";

interface LocalStoreData {
  profile: SiteProfileData;
  projects: ProjectData[];
}

const DATA_DIR = path.join(process.cwd(), ".data");
const STORE_PATH = path.join(DATA_DIR, "portfolio.json");

function withStableIds(projects: ProjectData[]): ProjectData[] {
  return projects.map((p, idx) => ({
    ...p,
    _id: p._id || `local-${p.slug || idx + 1}`,
  }));
}

export async function readLocalStore(): Promise<LocalStoreData> {
  try {
    const raw = await readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<LocalStoreData>;
    return {
      profile: {
        ...DEFAULT_SITE_PROFILE,
        ...(parsed.profile || {}),
      },
      projects: withStableIds(
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : DEFAULT_PROJECTS
      ),
    };
  } catch {
    const initial: LocalStoreData = {
      profile: DEFAULT_SITE_PROFILE,
      projects: withStableIds(DEFAULT_PROJECTS),
    };
    await writeLocalStore(initial);
    return initial;
  }
}

export async function writeLocalStore(data: LocalStoreData): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
}
