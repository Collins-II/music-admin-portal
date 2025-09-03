import { Schema, model, models } from "mongoose";

export interface ISong {
  _id?: string;            // optional because Mongoose adds it automatically
  title: string;
  artist: string;
  album?: string;          // ObjectId reference to Album
  coverUrl?: string;       // optional cover image
  url: string;             // audio file URL
  publicId: string;        // Cloudinary public ID
  duration?: number;       // seconds
  createdAt?: string;      // timestamps
  updatedAt?: string;
}

const SongSchema = new Schema<ISong>(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    album: { type: Schema.Types.ObjectId, ref: "Album" },
    coverUrl: { type: String },
    url: { type: String, required: true },
    publicId: { type: String, required: true },
    duration: { type: Number },
  },
  { timestamps: true }
);

export default models?.Song || model<ISong>("Song", SongSchema);
