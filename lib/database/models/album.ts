import { Schema, model, models } from "mongoose";
import { ISong } from "./song";

export interface IAlbum {
  _id?: string;
  title: string;
  artist: string;
  coverUrl: string;         // album cover image URL
  publicId: string;         // Cloudinary public ID
  songs: ISong[]; // populated ISong[] or ObjectId[]
  createdAt?: Date;
  updatedAt?: Date;
}

const AlbumSchema = new Schema<IAlbum>(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    coverUrl: { type: String, required: true },
    publicId: { type: String, required: true },
    songs: [{ type: Schema.Types.ObjectId, ref: "Song" }],
  },
  { timestamps: true }
);

export default models?.Album || model<IAlbum>("Album", AlbumSchema);
