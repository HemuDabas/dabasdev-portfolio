"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  brandName?: string;
  brandLogo?: string;
}

export default function Navbar({
  brandName = "LIONTECH",
  brandLogo = "/liontech-logo.jpg",
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const navigateToSection = (id: string) => {
    setIsOpen(false);
    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    router.push(`/#${id}`);
  };

  const goHome = () => {
    setIsOpen(false);
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    router.push("/");
  };

  const navItems = [
    { label: "Projects", id: "portfolio" },
    { label: "Architecture", id: "skills" },
    { label: "About", id: "about" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 pt-4 pb-2 pointer-events-none">
      <nav className="pointer-events-auto mx-auto max-w-4xl rounded-2xl border border-zinc-200/90 bg-white/85 px-4 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.08)] backdrop-blur-xl dark:border-zinc-800/90 dark:bg-[#111114]/85 dark:shadow-[0_16px_40px_rgba(0,0,0,0.55)] gold:border-[#D4AF37]/30 gold:bg-[#0D0C09]/90 gold:shadow-[0_16px_40px_rgba(212,175,55,0.08)]">
        <div className="flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            type="button"
            onClick={goHome}
            className="flex items-center gap-2.5 text-left group"
          >
            {brandLogo ? (
              <span className="inline-flex h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-950 dark:border-zinc-700/80 gold:border-[#D4AF37]/50 transition group-hover:scale-105">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brandLogo}
                  alt={brandName}
                  className="h-full w-full object-cover"
                />
              </span>
            ) : (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 text-zinc-900 dark:border-zinc-700/80 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/40 gold:text-[#D4AF37]">
                <Terminal className="h-3.5 w-3.5" />
              </span>
            )}
            <span className="font-bold text-sm tracking-wide text-zinc-950 dark:text-white gold:text-[#F3D27A]">
              {brandName}
            </span>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 text-xs font-medium text-zinc-600 dark:text-zinc-400 gold:text-zinc-400">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToSection(item.id)}
                className="hover:text-zinc-950 dark:hover:text-white gold:hover:text-[#F3D27A] transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => navigateToSection("contact")}
              className="rounded-lg border border-zinc-900 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-white dark:hover:text-zinc-950 gold:border-[#D4AF37] gold:bg-[#D4AF37] gold:text-black gold:hover:bg-[#E5C158] transition"
            >
              Let&apos;s Talk
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              aria-label="Toggle navigation"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg border border-zinc-200 bg-zinc-100 p-1.5 text-zinc-900 dark:border-zinc-800 dark:bg-[#18181c] dark:text-zinc-200 gold:border-[#D4AF37]/30 gold:bg-[#15130E] gold:text-[#F3D27A]"
            >
              {isOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="md:hidden mt-3 border-t border-zinc-200 dark:border-zinc-800 gold:border-[#D4AF37]/20 pt-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToSection(item.id)}
                className="block w-full rounded-lg px-3 py-2 text-left text-xs font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-[#18181c] dark:hover:text-white gold:text-zinc-300 gold:hover:bg-[#15130E] gold:hover:text-[#F3D27A] transition"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateToSection("contact")}
                className="w-full rounded-lg bg-zinc-950 px-3 py-2 text-xs font-semibold text-white dark:bg-white dark:text-zinc-950 gold:bg-[#D4AF37] gold:text-black"
              >
                Let&apos;s Talk
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
