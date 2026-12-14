"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Database,
  FolderKanban,
  Images,
  Info,
  LayoutTemplate,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  Sparkles,
} from "lucide-react";
import type { ProjectData, SiteProfileData } from "@/lib/types";
import ProjectsManager from "../components/dashboard/ProjectsManager";
import ProfileManager from "../components/dashboard/ProfileManager";
import SliderManager from "../components/dashboard/SliderManager";

type TabId =
  | "projects"
  | "slider"
  | "hero-about"
  | "experience"
  | "skills"
  | "contact";

export default function DashboardPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState<TabId>("projects");
  const [profile, setProfile] = useState<SiteProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [dbConnected, setDbConnected] = useState(false);
  const [dbConfigured, setDbConfigured] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const notify = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [profileRes, projectsRes] = await Promise.all([
        fetch("/api/profile", { cache: "no-store" }),
        fetch("/api/projects?all=true", { cache: "no-store" }),
      ]);
      const profileJson = (await profileRes.json()) as {
        profile: SiteProfileData;
        dbConnected: boolean;
        dbConfigured: boolean;
      };
      const projectsJson = (await projectsRes.json()) as {
        projects: ProjectData[];
      };

      setProfile(profileJson.profile);
      setProjects(projectsJson.projects || []);
      setDbConnected(Boolean(profileJson.dbConnected));
      setDbConfigured(Boolean(profileJson.dbConfigured));
    } catch {
      notify("Failed to load dashboard data.", "error");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const check = async () => {
      try {
        const res = await fetch("/api/auth");
        const data = (await res.json()) as { authenticated: boolean };
        setAuthenticated(data.authenticated);
        if (data.authenticated) {
          await loadDashboardData();
        }
      } finally {
        setAuthChecked(true);
      }
    };
    void check();
  }, [loadDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || "Invalid password");
        return;
      }
      setAuthenticated(true);
      setPassword("");
      await loadDashboardData();
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center text-sm text-zinc-500">
        Checking dashboard session...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-zinc-900 p-8 shadow-2xl space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-xl border border-zinc-700 bg-black shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/liontech-logo.jpg"
                  alt="LIONTECH"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-950 px-3 py-1 text-xs font-medium text-zinc-300">
                <Lock className="h-3.5 w-3.5" />
                Private Admin
              </div>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">
              LIONTECH Portfolio CMS
            </h1>
            <p className="text-sm text-zinc-400">
              Sign in to manage projects, skills, images, and all portfolio
              sections.
            </p>
          </div>

          <form onSubmit={(e) => void handleLogin(e)} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-zinc-300">
                Admin Email
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-zinc-300">
                Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-white focus:outline-none"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-400">{authError}</p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-xl bg-white py-2.5 text-sm font-semibold text-zinc-950 hover:bg-zinc-200 disabled:opacity-50 transition"
            >
              {loggingIn ? "Signing in..." : "Unlock Dashboard"}
            </button>
          </form>

          <div className="border-t border-zinc-800 pt-4 flex items-center justify-between text-xs text-zinc-500">
            <span>Protected Admin Access</span>
            <Link href="/" className="text-zinc-300 hover:text-white">
              ← Back to Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    {
      id: "projects",
      label: "Projects",
      icon: <FolderKanban className="h-4 w-4" />,
    },
    {
      id: "slider",
      label: "Project Carousel",
      icon: <Images className="h-4 w-4" />,
    },
    {
      id: "skills",
      label: "Skills",
      icon: <Sparkles className="h-4 w-4" />,
    },
    {
      id: "hero-about",
      label: "Hero & About",
      icon: <LayoutTemplate className="h-4 w-4" />,
    },
    {
      id: "experience",
      label: "Experience & Education",
      icon: <Briefcase className="h-4 w-4" />,
    },
    {
      id: "contact",
      label: "Contact & Footer",
      icon: <Mail className="h-4 w-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile?.brandLogo || "/liontech-logo.jpg"}
                alt={profile?.brandName || "LIONTECH"}
                className="h-full w-full object-cover"
              />
            </span>
            <div>
              <h1 className="text-base font-bold tracking-tight text-zinc-900">
                {profile?.brandName || "LIONTECH"} CMS Dashboard
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Live Portfolio
            </Link>
            <div
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                dbConnected
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-zinc-200 bg-zinc-100 text-zinc-700"
              }`}
            >
              <Database className="h-3.5 w-3.5" />
              {dbConnected
                ? "MongoDB: dabasDev-portfolio"
                : dbConfigured
                ? "Local Store (Atlas Offline)"
                : "Local Store Active"}
            </div>

            <button
              type="button"
              onClick={() => void loadDashboardData()}
              title="Reload data"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap gap-1 pb-2">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition ${
                  active
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {!dbConnected && (
          <div className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-sm text-zinc-800 shadow-xs">
            <Info className="h-5 w-5 shrink-0 text-zinc-600 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-zinc-900">
                Running in Local Storage Mode (all edits, skills &amp; projects save immediately)
              </p>
              <p className="text-xs text-zinc-600 leading-relaxed">
                To sync directly with your MongoDB Atlas cluster (<code>dabasDev-portfolio</code>), replace{" "}
                <code>&lt;db_password&gt;</code> in <code>.env.local</code> with your Atlas password and restart{" "}
                <code>npm run dev</code>. Your local changes will auto-seed into Atlas on first connect.
              </p>
            </div>
          </div>
        )}

        {toast && (
          <div
            className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold shadow-lg ${
              toast.type === "error"
                ? "bg-red-600 text-white"
                : "bg-zinc-900 text-white"
            }`}
          >
            {toast.type === "error" ? (
              <AlertCircle className="h-4 w-4" />
            ) : (
              <CheckCircle2 className="h-4 w-4" />
            )}
            {toast.message}
          </div>
        )}

        {loadingData || !profile ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center text-sm text-zinc-500">
            Loading portfolio data...
          </div>
        ) : (
          <>
            {activeTab === "projects" && (
              <ProjectsManager
                projects={projects}
                onProjectsChange={setProjects}
                onNotify={notify}
              />
            )}
            {activeTab === "slider" && (
              <SliderManager
                profile={profile}
                projects={projects}
                onProfileChange={setProfile}
                onNotify={notify}
              />
            )}
            {activeTab !== "projects" && activeTab !== "slider" && (
              <ProfileManager
                profile={profile}
                section={activeTab}
                onProfileChange={setProfile}
                onNotify={notify}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
