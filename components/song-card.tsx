"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

interface SongCardProps {
  song: {
    id: string;
    title: string;
    artist: string;
    album?: string;
    coverUrl?: string;
    audioUrl: string;
  };
}

export function SongCard({ song }: SongCardProps) {
  return (
    <motion.div layout whileHover={{ scale: 1.03 }} className="rounded-xl overflow-hidden shadow-lg">
      <Card>
        <CardContent className="p-4 space-y-3">
          {song.coverUrl && (
            <img src={song.coverUrl} alt={song.title} className="w-full h-40 object-cover rounded-lg" />
          )}
          <h3 className="text-lg font-semibold">{song.title}</h3>
          <p className="text-sm text-muted-foreground">{song.artist}</p>
          {song.album && <p className="text-xs italic">{song.album}</p>}
          <audio controls src={song.audioUrl} className="w-full" />
        </CardContent>
      </Card>
    </motion.div>
  );
}
