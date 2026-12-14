import { mkdir, readdir, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { Media } from "@/lib/models/Media";
import { connectToDatabase } from "@/lib/mongodb";

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
]);

const MAX_BYTES = 10 * 1024 * 1024; // 10MB

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items: { url: string; name: string; source: "public" | "db" }[] = [];

  try {
    const publicDir = path.join(process.cwd(), "public");
    const entries = await readdir(publicDir, { withFileTypes: true });
    for (const entry of entries) {
      if (
        entry.isFile() &&
        /\.(png|jpe?g|webp|gif|svg|jfif)$/i.test(entry.name)
      ) {
        items.push({
          url: `/${entry.name}`,
          name: entry.name,
          source: "public",
        });
      }
    }

    const uploadsDir = path.join(publicDir, "uploads");
    try {
      const uploadedFiles = await readdir(uploadsDir, { withFileTypes: true });
      for (const entry of uploadedFiles) {
        if (entry.isFile()) {
          items.push({
            url: `/uploads/${entry.name}`,
            name: entry.name,
            source: "public",
          });
        }
      }
    } catch {
      // public/uploads may not exist yet
    }
  } catch (err) {
    console.error("Failed reading public directory:", err);
  }

  const conn = await connectToDatabase();
  if (conn) {
    const mediaDocs = await Media.find({}, { filename: 1, createdAt: 1 })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    for (const doc of mediaDocs) {
      items.unshift({
        url: `/api/media/${String(doc._id)}`,
        name: doc.filename,
        source: "db",
      });
    }
  }

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "No image file provided." },
        { status: 400 }
      );
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        {
          error:
            "Unsupported file format. Use PNG, JPG, WEBP, GIF, SVG, or PDF.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File must be 10MB or smaller." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");

    const conn = await connectToDatabase();
    if (conn) {
      const saved = await Media.create({
        filename: safeName,
        contentType: file.type,
        data: buffer,
        size: file.size,
      });

      return NextResponse.json({
        url: `/api/media/${String(saved._id)}`,
        filename: safeName,
        storage: "mongodb",
      });
    }

    // Fallback to public/uploads if DB isn't configured yet
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });
    const uniqueName = `${Date.now()}-${safeName}`;
    await writeFile(path.join(uploadsDir, uniqueName), buffer);

    return NextResponse.json({
      url: `/uploads/${uniqueName}`,
      filename: uniqueName,
      storage: "local",
    });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload image." },
      { status: 500 }
    );
  }
}
