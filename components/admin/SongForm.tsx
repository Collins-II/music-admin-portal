"use client";
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { uploadToS3 } from '@/lib/s3';


export default function SongForm({ song }: { song?: any }) {
const [title, setTitle] = useState(song?.title ?? '');
const [audioFile, setAudioFile] = useState<File | null>(null);
const [coverFile, setCoverFile] = useState<File | null>(null);
const [loading, setLoading] = useState(false);


const handleSubmit = async (e: React.FormEvent) => {
e.preventDefault();
setLoading(true);
// Upload assets via signed URL or server route
// Example: send FormData to /api/admin/songs
const fd = new FormData();
fd.append('title', title);
if (audioFile) fd.append('audio', audioFile);
if (coverFile) fd.append('cover', coverFile);
await fetch('/api/admin/songs', { method: 'POST', body: fd });
setLoading(false);
}


return (
<form onSubmit={handleSubmit} className="space-y-4">
<Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Song title" />
<input type="file" accept="audio/*" onChange={(e)=> setAudioFile(e.target.files?.[0] ?? null)} />
<input type="file" accept="image/*" onChange={(e)=> setCoverFile(e.target.files?.[0] ?? null)} />
<Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Song'}</Button>
</form>
);
}