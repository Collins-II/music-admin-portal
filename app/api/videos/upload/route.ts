import { connectToDatabase } from "@/lib/database";
import Video from "@/lib/database/models/video";
import { NextResponse } from "next/server";


export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();

    const video = await Video.create(body);

    return NextResponse.json(video, { status: 201 });
  } catch (error) {
    console.error("Error saving video:", error);
    return NextResponse.json({ error: "Failed to save video" }, { status: 500 });
  }
}
