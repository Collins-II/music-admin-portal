"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { Calendar } from "lucide-react";
import { timeAgo } from "@/lib/utils";

// types/video.ts

export interface Video {
  id: string;            // YouTube video ID
  title: string;         // Video title
  publishedAt: string;   // ISO date string of publication    // Optional description
  thumbnail?: string;    // Optional thumbnail URL
}

export interface VideoCardProps {
  video: Video;                          // Single video object                         // Current page for pagination // Function to save/post video to DB
}


export default function VideoCard({ video }: VideoCardProps) {
  const [openPreview, setOpenPreview] = useState(false);

  const handleSaveVideo = async (video: Video) => {
      try {
        const res = await fetch("/api/videos/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(video),
        });
  
        if (res.ok) {
          setOpenPreview(false)
         // toast({ title: "Success", description: `${video.title} saved to database!` });
        } else {
          //toast({ title: "Error", description: "Failed to save video." });
        }
      } catch (err) {
        console.error("Error saving video:", err);
      }
    };

  return (
    <>
      <motion.div
        key={video.id}
        whileHover={{ scale: 1.05 }}
        className="snap-center w-full flex-shrink-0 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-b from-slate-900/60 to-slate-800/80 transition-transform duration-300 cursor-pointer"
        onClick={() => setOpenPreview(true)}
      >
        <div className="relative w-full h-60">
          <iframe
            src={`https://www.youtube.com/embed/${video.id}`}
            title={video.title}
            className="w-full h-full rounded-t-2xl pointer-events-none"
            allowFullScreen
          />
          <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-slate-900/90 to-transparent"></div>
        </div>

        <div className="bg-slate-900 p-4 flex flex-col justify-between h-full">
          <h3 className="text-neutral-200 font-bold text-lg line-clamp-2" title={video.title}>
            {video.title}
          </h3>

          <div className="flex items-center gap-2 text-xs mt-1">
            <Calendar size={14} className="text-indigo-400" />
            {timeAgo(video.publishedAt)}
          </div>
        </div>
      </motion.div>

      {/* Modal Preview */}
      <Dialog open={openPreview} onOpenChange={setOpenPreview}>
        <DialogContent className="max-w-2xl w-full p-0 bg-slate-900 rounded-2xl overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-white px-4 py-2">{video.title}</DialogTitle>
            <DialogClose className="absolute top-3 right-3 text-white" />
          </DialogHeader>

          <div className="w-full h-[400px]">
            <iframe
              src={`https://www.youtube.com/embed/${video.id}`}
              title={video.title}
              className="w-full h-full"
              allowFullScreen
            />
          </div>

          <div className="p-4 flex justify-end gap-2">
            <Button
              onClick={() => handleSaveVideo(video)}
              variant="destructive"
            >
              Post Video
            </Button>
            <Button onClick={() => setOpenPreview(false)} variant="secondary">
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
