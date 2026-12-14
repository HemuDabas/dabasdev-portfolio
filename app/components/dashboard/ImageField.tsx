"use client";

import { useRef, useState } from "react";
import { FolderOpen, Image as ImageIcon, Upload, X } from "lucide-react";

interface MediaItem {
  url: string;
  name: string;
  source: "public" | "db";
}

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  aspect?: "video" | "square";
  helperText?: string;
}

export default function ImageField({
  label,
  value,
  onChange,
  aspect = "video",
  helperText,
}: ImageFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [libraryItems, setLibraryItems] = useState<MediaItem[]>([]);
  const [loadingLibrary, setLoadingLibrary] = useState(false);

  const handleFile = async (file: File) => {
    setError("");
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || "Failed to upload image.");
        return;
      }
      onChange(data.url);
    } catch {
      setError("Network error while uploading.");
    } finally {
      setUploading(false);
    }
  };

  const openLibrary = async () => {
    setLibraryOpen(true);
    setLoadingLibrary(true);
    try {
      const res = await fetch("/api/upload");
      if (res.ok) {
        const data = (await res.json()) as { items?: MediaItem[] };
        setLibraryItems(data.items || []);
      }
    } catch {
      // ignore
    } finally {
      setLoadingLibrary(false);
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-zinc-900">
          {label}
        </label>
        {helperText && (
          <span className="text-xs text-zinc-500">{helperText}</span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-4 items-start rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5">
        {/* Preview */}
        <div
          className={`relative overflow-hidden rounded-lg border border-zinc-200 bg-white flex items-center justify-center ${
            aspect === "square" ? "h-36 w-36 mx-auto sm:mx-0" : "h-28 w-full"
          }`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={label}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-1 text-zinc-400">
              <ImageIcon className="h-6 w-6" />
              <span className="text-[11px]">No image</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="space-y-2.5">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/1.png or https://..."
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs text-zinc-900 focus:border-zinc-900 focus:outline-none"
          />

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleFile(file);
                e.target.value = "";
              }}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 disabled:opacity-50 transition"
            >
              <Upload className="h-3.5 w-3.5" />
              {uploading ? "Uploading..." : "Upload New Image"}
            </button>

            <button
              type="button"
              onClick={() => void openLibrary()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100 transition"
            >
              <FolderOpen className="h-3.5 w-3.5" />
              Choose from Library
            </button>
          </div>

          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>

      {/* Library Modal */}
      {libraryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3.5">
              <div>
                <h3 className="text-sm font-semibold text-zinc-900">
                  Media Library
                </h3>
                <p className="text-xs text-zinc-500">
                  Select an uploaded image or an existing asset from public/
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLibraryOpen(false)}
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5">
              {loadingLibrary ? (
                <p className="text-center text-sm text-zinc-500 py-8">
                  Loading images...
                </p>
              ) : libraryItems.length === 0 ? (
                <p className="text-center text-sm text-zinc-500 py-8">
                  No images found yet. Upload an image above.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {libraryItems.map((item) => {
                    const selected = value === item.url;
                    return (
                      <button
                        key={item.url}
                        type="button"
                        onClick={() => {
                          onChange(item.url);
                          setLibraryOpen(false);
                        }}
                        className={`group overflow-hidden rounded-xl border text-left transition ${
                          selected
                            ? "border-zinc-900 ring-2 ring-zinc-900"
                            : "border-zinc-200 hover:border-zinc-400"
                        }`}
                      >
                        <div className="aspect-video bg-zinc-100 overflow-hidden">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.url}
                            alt={item.name}
                            className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                          />
                        </div>
                        <div className="px-2.5 py-1.5 bg-white">
                          <p className="truncate text-[11px] font-medium text-zinc-800">
                            {item.name}
                          </p>
                          <p className="text-[10px] text-zinc-400 uppercase">
                            {item.source === "db" ? "Uploaded" : "Public Asset"}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
