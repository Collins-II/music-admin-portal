import { NextRequest, NextResponse } from "next/server";
import { Readable } from "stream";
import cloudinary from "@/lib/cloudinary";
import { connectToDatabase } from "@/lib/database";
import Album from "@/lib/database/models/album";
import Song from "@/lib/database/models/song";


async function bufferFromFile(file: File): Promise<Buffer> {
  const arrayBuffer = await file.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

export async function POST(req: NextRequest) {
  await connectToDatabase();

  const formData = await req.formData();
  const albumTitle = formData.get("albumTitle") as string;
  const cover = formData.get("cover") as File;
  const files = formData.getAll("songs") as File[];

  if (!albumTitle || !cover || files.length === 0) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  // Upload album cover
  const coverBuffer = await bufferFromFile(cover);
  const coverResult = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      { folder: "albums", resource_type: "image" },
      (err, result) => (err ? reject(err) : resolve(result))
    ).end(coverBuffer);
  });

  const albumCover = coverResult as any;

  // Create album
  const album = await Album.create({
    title: albumTitle,
    artist: "Rich Bizzy",
    coverUrl: albumCover.secure_url,
    publicId: albumCover.public_id,
    songs: [],
  });

  // Upload each song
  for (const file of files) {
    const buffer = await bufferFromFile(file);
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { resource_type: "video", folder: `albums/${albumTitle}` },
        (err, result) => (err ? reject(err) : resolve(result))
      ).end(buffer);
    });

    const result = uploadResult as any;

    const song = await Song.create({
      title: file.name.replace(/\.[^/.]+$/, ""),
      artist: "Rich Bizzy",
      album: album._id,
      coverUrl: albumCover.secure_url,
      url: result.secure_url,
      publicId: result.public_id,
      duration: result.duration,
    });

    album.songs.push(song._id);
  }

  await album.save();

  return NextResponse.json({ success: true, album });
}
