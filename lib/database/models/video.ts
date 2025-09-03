import mongoose, { Schema, Document } from "mongoose";

export interface IVideo extends Document {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
}

const VideoSchema: Schema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    thumbnail: { type: String, required: true },
    publishedAt: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Video || mongoose.model<IVideo>("Video", VideoSchema);
