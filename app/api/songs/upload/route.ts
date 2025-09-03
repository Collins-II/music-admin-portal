import { NextRequest, NextResponse } from "next/server";
import { Readable } from "stream";
import cloudinary from "@/lib/cloudinary";
import { connectToDatabase } from "@/lib/database";
import Song from "@/lib/database/models/song";


async function bufferFromFile(file: File): Promise<Buffer> {
  const arrayBuffer = await file.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

export async function POST(req: NextRequest) {
  await connectToDatabase();

  const formData = await req.formData();
  const file = formData.get("file") as File;
  const title = formData.get("title") as string;
  const coverUrl = formData.get("cover") as File;;

  if (!file || !coverUrl || !title) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

   // Upload album cover
    const coverBuffer = await bufferFromFile(coverUrl);
    const coverResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: "albums", resource_type: "image" },
        (err, result) => (err ? reject(err) : resolve(result))
      ).end(coverBuffer);
    });
  
  const songCover = coverResult as any;

  const buffer = await bufferFromFile(file);

  const uploadResult = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      { resource_type: "video", folder: "songs" },
      (err, result) => (err ? reject(err) : resolve(result))
    ).end(buffer);
  });

  const result = uploadResult as any;

  const song = await Song.create({
    title,
    artist: "Rich Bizzy",
    url: result.secure_url,
    publicId: result.public_id,
    coverUrl: songCover.secure_url,
    duration: result.duration,
  });

  return NextResponse.json({ success: true, song });
}
