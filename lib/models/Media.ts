import mongoose, { Schema, type Model } from "mongoose";

export interface MediaDocument {
  _id: mongoose.Types.ObjectId;
  filename: string;
  contentType: string;
  data: Buffer;
  size: number;
  createdAt: Date;
}

const MediaSchema = new Schema<MediaDocument>(
  {
    filename: { type: String, required: true },
    contentType: { type: String, required: true },
    data: { type: Buffer, required: true },
    size: { type: Number, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const Media: Model<MediaDocument> =
  mongoose.models.Media || mongoose.model<MediaDocument>("Media", MediaSchema);
