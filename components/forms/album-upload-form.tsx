"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Upload, Music, ImageIcon } from "lucide-react";

interface AlbumUploadFormProps {
  onSuccess?: () => void; // ✅ optional callback
}

export default function AlbumUploadForm({ onSuccess }: AlbumUploadFormProps) {
  const [albumTitle, setAlbumTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [cover, setCover] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const [songs, setSongs] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadedAlbum, setUploadedAlbum] = useState<any>(null);

  // Cover dropzone
  const {
    getRootProps: getCoverRoot,
    getInputProps: getCoverInput,
    isDragActive: isCoverDragActive,
  } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      setCover(file);
      setCoverPreview(URL.createObjectURL(file));
    },
  });

  // Songs dropzone
  const {
    getRootProps: getSongsRoot,
    getInputProps: getSongsInput,
    isDragActive: isSongsDragActive,
  } = useDropzone({
    accept: { "audio/*": [] },
    multiple: true,
    onDrop: (acceptedFiles) => {
      setSongs((prev) => [...prev, ...acceptedFiles]);
    },
  });

  const handleUpload = async () => {
    if (!albumTitle || !artist || !cover || songs.length === 0) {
      alert("Please fill all fields and upload cover + songs.");
      return;
    }
    setUploading(true);

    const formData = new FormData();
    formData.append("albumTitle", albumTitle);
    formData.append("artist", artist);
    formData.append("cover", cover);
    songs.forEach((song) => formData.append("songs", song));

    const res = await fetch("/api/albums/upload", { method: "POST", body: formData });
    const data = await res.json();
    setUploading(false);

    if (data.success) {
      setUploadedAlbum(data.album);

      // ✅ call parent callback
      if (onSuccess) onSuccess();

      // ✅ clear form after success
      setAlbumTitle("");
      setArtist("");
      setCover(null);
      setCoverPreview(null);
      setSongs([]);
    } else {
      alert(data.error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-6 w-full mx-auto"
    >
      <Card className="shadow-xl border border-slate-200">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <Music className="w-6 h-6 text-blue-600" />
            Upload New Album
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Album Title */}
          <div className="space-y-2">
            <Label htmlFor="albumTitle">Album Title</Label>
            <Input
              id="albumTitle"
              placeholder="Enter album title"
              value={albumTitle}
              onChange={(e) => setAlbumTitle(e.target.value)}
            />
          </div>

          {/* Artist */}
          <div className="space-y-2">
            <Label htmlFor="artist">Artist</Label>
            <Input
              id="artist"
              placeholder="Enter artist name"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
            />
          </div>

          {/* Cover Upload with Dropzone */}
          <div className="space-y-2">
            <Label>Album Cover</Label>
            <div
              {...getCoverRoot()}
              className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition ${
                isCoverDragActive ? "bg-blue-50 border-blue-400" : "hover:bg-slate-50"
              }`}
            >
              <input {...getCoverInput()} />
              {coverPreview ? (
                <img
                  src={coverPreview}
                  alt="Album cover preview"
                  className="w-40 h-40 object-cover rounded-lg shadow-md"
                />
              ) : (
                <div className="flex flex-col items-center text-slate-500">
                  <ImageIcon className="w-12 h-12 mb-2" />
                  <p>Drag & drop or click to upload cover</p>
                </div>
              )}
            </div>
          </div>

          {/* Songs Upload with Dropzone */}
          <div className="space-y-2">
            <Label>Songs</Label>
            <div
              {...getSongsRoot()}
              className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition ${
                isSongsDragActive ? "bg-blue-50 border-blue-400" : "hover:bg-slate-50"
              }`}
            >
              <input {...getSongsInput()} />
              <Upload className="w-12 h-12 text-slate-500 mb-2" />
              <p className="text-slate-500">
                {isSongsDragActive ? "Drop your songs here" : "Drag & drop or click to select songs"}
              </p>
            </div>

            {songs.length > 0 && (
              <ul className="list-disc list-inside text-sm mt-2 space-y-1 text-slate-600">
                {songs.map((song, idx) => (
                  <li key={idx}>{song.name}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Upload Button */}
          <Button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {uploading ? "Uploading Album..." : "Upload Album"}
          </Button>

          {/* Uploaded Album Preview */}
          {uploadedAlbum && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 p-4 rounded-xl bg-slate-50 border"
            >
              <h2 className="font-bold text-lg">{uploadedAlbum.title}</h2>
              <p className="text-sm text-slate-600">{uploadedAlbum.artist}</p>

              <div className="mt-4 flex flex-col items-center">
                <img
                  src={uploadedAlbum.coverUrl}
                  alt="Album cover"
                  className="w-40 h-40 object-cover rounded-lg shadow-md"
                />
              </div>

              <div className="mt-4 space-y-3">
                <h3 className="font-semibold text-slate-700">Tracks:</h3>
                {uploadedAlbum.songs.map((song: any, idx: number) => (
                  <div key={idx} className="p-3 bg-white border rounded-lg shadow-sm">
                    <p className="font-medium">{song.title}</p>
                    <audio controls src={song.url} className="mt-2 w-full" />
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
