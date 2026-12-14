import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { Media } from "@/lib/models/Media";
import { connectToDatabase } from "@/lib/mongodb";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid media ID" }, { status: 400 });
  }

  const conn = await connectToDatabase();
  if (!conn) {
    return NextResponse.json(
      { error: "Database unavailable" },
      { status: 503 }
    );
  }

  const media = await Media.findById(id).lean();
  if (!media || !media.data) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  const rawBuffer = Buffer.isBuffer(media.data)
    ? media.data
    : Buffer.from((media.data as { buffer: Uint8Array }).buffer);

  return new NextResponse(new Uint8Array(rawBuffer), {
    status: 200,
    headers: {
      "Content-Type": media.contentType,
      "Content-Length": String(rawBuffer.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
