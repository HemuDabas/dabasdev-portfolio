"use client";

import { Crown, Moon, Sun } from "lucide-react";
import type { ThemeMode } from "@/lib/types";

export function applyThemeToDom(mode: ThemeMode) {
  const root = document.documentElement;
  if (mode === "light") {
    root.classList.remove("dark", "gold");
  } else if (mode === "gold") {
    root.classList.add("dark", "gold");
  } else {
    root.classList.add("dark");
    root.classList.remove("gold");
  }
  localStorage.setItem("dabasdev-theme", mode);
}

export default function ThemeToggle() {
  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className="inline-flex items-center gap-0.5 rounded-lg border border-zinc-200 bg-zinc-100 p-0.5 dark:border-zinc-800 dark:bg-[#18181c] gold:border-[#D4AF37]/30 gold:bg-[#11100d]"
    >
      <button
        type="button"
        onClick={() => applyThemeToDom("dark")}
        title="Obsidian Dark Theme"
        aria-label="Obsidian Dark Theme"
        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 transition hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white dark:bg-zinc-800 dark:text-white gold:bg-transparent gold:text-zinc-500 gold:hover:text-[#F3D27A]"
      >
        <Moon className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={() => applyThemeToDom("light")}
        title="Light Studio Theme"
        aria-label="Light Studio Theme"
        className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white text-zinc-950 shadow-xs transition dark:bg-transparent dark:text-zinc-400 dark:shadow-none dark:hover:text-white gold:text-zinc-500 gold:hover:text-[#F3D27A]"
      >
        <Sun className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={() => applyThemeToDom("gold")}
        title="Black & Gold Theme"
        aria-label="Black & Gold Theme"
        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-zinc-500 transition hover:text-amber-600 dark:text-zinc-400 dark:hover:text-[#D4AF37] gold:bg-[#D4AF37] gold:text-black"
      >
        <Crown className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
