"use client";

import { useMemo, useRef, useState } from "react";
import { ChevronDown, RotateCcw, Upload, X } from "lucide-react";
import {
  ICON_PRESETS,
  getTechIcon,
  isCustomIconUrl,
} from "@/lib/tech-icons";

interface IconPickerFieldProps {
  itemName: string;
  value?: string;
  onChange: (icon: string) => void;
  compact?: boolean;
}

export default function IconPickerField({
  itemName,
  value = "",
  onChange,
  compact = false,
}: IconPickerFieldProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const filteredPresets = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return ICON_PRESETS;
    return ICON_PRESETS.filter(
      (p) => p.label.toLowerCase().includes(q) || p.key.includes(q)
    );
  }, [search]);

  const activeLabel = useMemo(() => {
    if (!value) return "Auto";
    if (isCustomIconUrl(value)) return "Uploaded";
    const found = ICON_PRESETS.find((p) => p.key === value);
    return found ? found.label : "Custom";
  }, [value]);

  const handleUpload = async (file: File) => {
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
        setError(data.error || "Failed to upload icon.");
        return;
      }
      onChange(data.url);
      setOpen(false);
    } catch {
      setError("Network error while uploading icon.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        title="Choose or upload icon"
        className={`inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 hover:border-zinc-500 transition ${
          compact ? "px-2.5 py-1.5 text-xs" : "px-3 py-2 text-xs"
        }`}
      >
        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-zinc-100">
          {getTechIcon(itemName, "h-3.5 w-3.5", value)}
        </span>
        <span className="max-w-[82px] truncate font-medium text-zinc-700">
          {activeLabel}
        </span>
        <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-40 mt-2 w-80 sm:w-96 rounded-xl border border-zinc-200 bg-white p-3 shadow-2xl space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-zinc-900">
              Select or Upload Icon
            </span>
            <div className="flex items-center gap-1.5">
              {value && (
                <button
                  type="button"
                  onClick={() => {
                    onChange("");
                    setOpen(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-100"
                >
                  <RotateCcw className="h-3 w-3" />
                  Auto
                </button>
              )}
              <button
                type="button"
                aria-label="Close icon picker"
                onClick={() => setOpen(false)}
                className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Search & Upload Row */}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search icon (e.g. react, mysql)..."
              className="flex-1 rounded-lg border border-zinc-300 bg-zinc-50 px-2.5 py-1.5 text-xs text-zinc-900 focus:border-zinc-900 focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-zinc-800 disabled:opacity-50"
            >
              <Upload className="h-3 w-3" />
              {uploading ? "Uploading..." : "Upload"}
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="image/*,.svg"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleUpload(file);
                e.target.value = "";
              }}
            />
          </div>

          {/* Custom Icon URL Input */}
          <input
            type="text"
            value={isCustomIconUrl(value) ? value : ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste custom icon image/SVG URL..."
            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-[11px] text-zinc-800 focus:border-zinc-900 focus:bg-white focus:outline-none"
          />

          {error && <p className="text-[11px] text-red-600">{error}</p>}

          {/* Preset Icons Grid */}
          <div className="grid max-h-48 grid-cols-4 gap-1.5 overflow-y-auto pr-1">
            {filteredPresets.map((preset) => {
              const selected = value === preset.key;
              return (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => {
                    onChange(preset.key);
                    setOpen(false);
                  }}
                  title={preset.label}
                  className={`flex flex-col items-center gap-1 rounded-lg border p-2 text-center transition ${
                    selected
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 bg-zinc-50/70 text-zinc-700 hover:border-zinc-400 hover:bg-white"
                  }`}
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white/90 p-0.5">
                    {preset.render("h-3.5 w-3.5")}
                  </span>
                  <span className="w-full truncate text-[10px] font-medium">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
