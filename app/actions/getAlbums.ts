import { connectToDatabase } from "@/lib/database";
import Album, { IAlbum } from "@/lib/database/models/album";
import { ISong } from "@/lib/database/models/song";

/**
 * Fetch albums and format them for the DataTable
 */
export const getAlbums = async () => {
  try {
    await connectToDatabase();

    // Populate songs for each album
    const albums = await Album.find()
      .populate<{ songs: ISong[] }>("songs")
      .lean<IAlbum[]>();

    // Normalize to match DataTable schema
    return albums.map((album, index) => ({
      id: index + 1, // DataTable expects number ID
      title: album.title,
      cover: album.coverUrl,
      status: "Done", // placeholder, since your schema requires it
      plays: "0", // placeholder until you have analytics
      downloads: "0", // placeholder
      feature: album.artist, // optional "feature" column
      duration: album.songs
        .filter((s): s is ISong => typeof s !== "string")
        .reduce((acc, song) => acc + (song.duration || 0), 0)
        .toString(),
      releaseDate: album.createdAt
        ? new Date(album.createdAt).toISOString().split("T")[0]
        : "",
    }));
  } catch (error) {
    console.error("[GET_ALBUMS_ERR]", error);
    throw new Error("Failed to fetch albums");
  }
};
