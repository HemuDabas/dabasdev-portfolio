import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { readLocalStore, writeLocalStore } from "@/lib/local-store";
import { SiteProfile } from "@/lib/models/SiteProfile";
import { connectToDatabase } from "@/lib/mongodb";
import { getPortfolioData } from "@/lib/seed";
import type { SiteProfileData } from "@/lib/types";

function revalidateAllPages() {
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/skills");
  revalidatePath("/portfolio");
}

export async function GET() {
  const data = await getPortfolioData();
  return NextResponse.json({
    profile: data.profile,
    dbConnected: data.dbConnected,
    dbConfigured: data.dbConfigured,
  });
}

export async function PUT(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = (await request.json()) as Partial<SiteProfileData>;
    const { _id, ...updates } = payload;
    void _id;

    // Clean empty skill entries before saving
    if (Array.isArray(updates.skills)) {
      updates.skills = updates.skills
        .filter((s) => s && typeof s.name === "string" && s.name.trim() !== "")
        .map((s) => ({
          name: s.name.trim(),
          percentage: Math.min(100, Math.max(0, Number(s.percentage) || 0)),
          category: (s.category || "General").trim(),
          icon: typeof s.icon === "string" ? s.icon.trim() : "",
        }));
    }

    // Clean & sync heroTechStackItems with heroTechStack
    if (Array.isArray(updates.heroTechStackItems)) {
      updates.heroTechStackItems = updates.heroTechStackItems
        .filter((t) => t && typeof t.name === "string" && t.name.trim() !== "")
        .map((t) => ({
          name: t.name.trim(),
          icon: typeof t.icon === "string" ? t.icon.trim() : "",
        }));
      updates.heroTechStack = updates.heroTechStackItems.map((t) => t.name);
    }

    // Clean empty project slider entries before saving
    if (Array.isArray(updates.projectSlider)) {
      updates.projectSlider = updates.projectSlider
        .filter((item) => item && typeof item.image === "string" && item.image.trim() !== "")
        .map((item) => ({
          title: (item.title || "Project Preview").trim(),
          tag: (item.tag || "Recent Project").trim(),
          overview: (item.overview || "").trim(),
          image: item.image.trim(),
          projectSlug: (item.projectSlug || "").trim(),
          liveUrl: (item.liveUrl || "").trim(),
        }));
    }

    const conn = await connectToDatabase();
    if (!conn) {
      const store = await readLocalStore();
      const updatedProfile: SiteProfileData = {
        ...store.profile,
        ...updates,
      };
      await writeLocalStore({
        ...store,
        profile: updatedProfile,
      });
      revalidateAllPages();
      return NextResponse.json({
        profile: updatedProfile,
        storage: "local",
      });
    }

    let existing = await SiteProfile.findOne();
    if (!existing) {
      existing = await SiteProfile.create(updates);
    } else {
      Object.assign(existing, updates);
      await existing.save();
    }

    revalidateAllPages();
    return NextResponse.json({
      profile: existing.toObject(),
      storage: "mongodb",
    });
  } catch (err) {
    console.error("Error updating profile:", err);
    return NextResponse.json(
      { error: "Failed to save profile changes." },
      { status: 500 }
    );
  }
}
