import { connectToDatabase } from "@/lib/database";
import Song, { ISong } from "@/lib/database/models/song";

/**
 * Fetch songs and format them for the DataTable
 */
export const getSongs = async () => {
  try {
    await connectToDatabase();

    const songs = await Song.find().lean<ISong[]>();
    console.log("COVE_IMAG",songs)

    // Normalize to match DataTable schema
    return songs.map((song, index) => ({
      id: index + 1, // DataTable expects number ID
      title: song.title,
      cover: song.coverUrl,
      status: "Done", // placeholder
      plays: "0", // placeholder until you track plays
      downloads: "0", // placeholder until you track downloads
      feature: song.artist,
      duration: song.duration ? `${song.duration}s` : "N/A",
      releaseDate: song.createdAt
        ? new Date(song.createdAt).toISOString().split("T")[0]
        : "",
    }));
  } catch (error) {
    console.error("[GET_SONGS_ERR]", error);
    throw new Error("Failed to fetch songs");
  }
};
