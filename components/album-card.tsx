"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Music } from "lucide-react";
import { IAlbum } from "@/lib/database/models/album";

interface AlbumCardProps {
  album: IAlbum;
}

export const AlbumCard = ({ album }: AlbumCardProps) => {
  return (
    <motion.div
      layout
      whileHover={{ scale: 1.03 }}
      className="cursor-pointer"
    >
      <Card className="shadow-lg border border-slate-200 hover:shadow-xl transition">
        <CardHeader className="p-4 flex items-center gap-3">
          {album.coverUrl ? (
            <img
              src={album.coverUrl}
              alt={album.title}
              className="w-16 h-16 object-cover rounded-md shadow-sm"
            />
          ) : (
            <div className="w-16 h-16 bg-slate-100 flex items-center justify-center rounded-md">
              <Music className="w-6 h-6 text-slate-400" />
            </div>
          )}
          <div>
            <CardTitle className="text-lg font-semibold">{album.title}</CardTitle>
            <p className="text-sm text-slate-500">{album.artist}</p>
          </div>
        </CardHeader>

        <CardContent className="space-y-2">
          <h4 className="font-medium text-slate-700">Tracks:</h4>
          <ul className="list-disc list-inside text-sm text-slate-600 max-h-40 overflow-y-auto">
            {album.songs.map((song) => (
              <li key={song._id} className="truncate">
                {song.title}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
};
