"use client";

import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface UploadProps {
    onSuccess: () => void
}

export default function SingleUploadForm({ onSuccess }: UploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string>("");
  const [uploading, setUploading] = useState(false);
  const [uploadedSong, setUploadedSong] = useState<any>(null);

  // Audio dropzone
  const {
    getRootProps: getAudioRoot,
    getInputProps: getAudioInput,
    isDragActive: isAudioDragActive,
  } = useDropzone({
    accept: { "audio/*": [] },
    multiple: false,
    onDrop: (acceptedFiles) => {
      setFile(acceptedFiles[0]);
    },
  });

  // Cover dropzone
  const {
    getRootProps: getCoverRoot,
    getInputProps: getCoverInput,
    isDragActive: isCoverDragActive,
  } = useDropzone({
    accept: { "image/*": [] },
    multiple: false,
    onDrop: (acceptedFiles: any) => {
      const cover = acceptedFiles[0];
      setCoverFile(cover);
      setCoverPreview(URL.createObjectURL(cover));
    },
  });

  const handleUpload = async () => {
    if (!file || !title || !artist) {
      alert("Please fill in title, artist, and select a song file.");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("artist", artist);
    if (coverFile) formData.append("cover", coverFile);

    const res = await fetch("/api/songs/upload", { method: "POST", body: formData });
    const data = await res.json();
    setUploading(false);

    if (data.success) setUploadedSong(data.song);
     // ✅ call parent callback
    if (onSuccess) onSuccess();
    else alert(data.error);
  };

  return (
    <div className="p-6 w-full mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-6"
      >
        Upload Single Song
      </motion.h1>

      <Card className="p-6 shadow-lg rounded-2xl">
        <CardContent className="space-y-4">
          {/* Title */}
          <div>
            <label className="block font-medium">Song Title</label>
            <Input
              placeholder="Enter song title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Artist */}
          <div>
            <label className="block font-medium">Artist</label>
            <Input
              placeholder="Enter artist name"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
            />
          </div>

          {/* Cover Upload */}
          <div {...getCoverRoot()} className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer">
            <input {...getCoverInput()} />
            {coverPreview ? (
              <img src={coverPreview} alt="Cover preview" className="mx-auto max-h-40 rounded-lg" />
            ) : (
              <p className="text-gray-500">
                {isCoverDragActive ? "Drop cover image here" : "Drag & drop or click to select cover image"}
              </p>
            )}
          </div>

          {/* Audio Upload */}
          <div {...getAudioRoot()} className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer">
            <input {...getAudioInput()} />
            {file ? (
              <p className="font-medium text-green-600">{file.name}</p>
            ) : (
              <p className="text-gray-500">
                {isAudioDragActive ? "Drop audio file here" : "Drag & drop or click to select audio file"}
              </p>
            )}
          </div>

          {/* Upload Button */}
          <Button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {uploading ? "Uploading..." : "Upload Song"}
          </Button>

          {/* Uploaded Preview */}
          {uploadedSong && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 space-y-2"
            >
              <h2 className="font-semibold text-lg">{uploadedSong.title}</h2>
              {uploadedSong.coverUrl && (
                <img
                  src={uploadedSong.coverUrl}
                  alt="Cover"
                  className="max-h-40 rounded-lg"
                />
              )}
              <audio controls src={uploadedSong.url} className="w-full mt-2" />
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
