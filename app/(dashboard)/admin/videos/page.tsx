"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { getYoutubeVideos } from ".";
import { Calendar } from "lucide-react";
import { timeAgo } from "@/lib/utils";
import VideoCard from "@/components/video_card";

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
}

export default function AdminVideosPage() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [filteredVideos, setFilteredVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const res = await fetch("/api/youtube");
        const data = await res.json();
        setVideos(data.videos);
        setFilteredVideos(data.videos);
      } catch (err) {
        console.error("Error fetching videos:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, []);

  useEffect(() => {
    const filtered = videos.filter((v) =>
      v.title.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredVideos(filtered);
    setPage(1); // reset page when search changes
  }, [search, videos]);

  // Pagination logic
  const startIndex = (page - 1) * pageSize;
  const paginatedVideos = filteredVideos?.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(filteredVideos?.length / pageSize);

  return (
    <div className="p-8">
     
      <Input
        placeholder="Search videos by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 max-w-md"
      />

      {loading ? (
        <p className="text-gray-500">Loading videos...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {paginatedVideos.map((video) => (
             <VideoCard video={video} key={video.id} />

            ))}
          </div>

          {/* Pagination controls */}
          <div className="flex justify-center items-center mt-6 space-x-3">
            <Button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              variant="outline"
            >
              Previous
            </Button>
            <span>
              Page {page} of {totalPages}
            </span>
            <Button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              variant="outline"
            >
              Next
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
