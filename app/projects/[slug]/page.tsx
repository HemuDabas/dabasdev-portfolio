import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { getProjectBySlug } from "@/lib/seed";
import Footer from "@/app/components/footer";
import Navbar from "@/app/components/navbar";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { project, profile } = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100 gold:bg-[#060608] gold:text-amber-50 transition-colors duration-200">
      <Navbar brandName={profile.brandName} brandLogo={profile.brandLogo} />

      <main className="flex-1 px-4 sm:px-6 pt-8 pb-16">
        <div className="mx-auto max-w-5xl space-y-6">
          {/* Header Bento Card */}
          <div className="rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-10 space-y-6 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] dark:shadow-2xl gold:border-[#D4AF37]/25 gold:bg-[#0D0C09]">
            <Link
              href="/#portfolio"
              className="inline-flex items-center gap-2 text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Selected Work
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-700 dark:bg-[#18181c] dark:text-zinc-300">
                {project.category || "Web App"}
              </span>
              {project.featured && (
                <span className="rounded-full bg-zinc-950 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white dark:bg-white dark:text-zinc-950">
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {project.title}
            </h1>

            {project.shortDescription && (
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
                {project.shortDescription}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 gold:bg-[#D4AF37] gold:text-black gold:hover:bg-[#E5C158] transition"
                >
                  Visit Live Site
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-zinc-50 px-5 py-2.5 text-sm font-medium text-zinc-900 hover:border-zinc-400 dark:border-zinc-700 dark:bg-[#18181c] dark:text-white dark:hover:border-zinc-500 transition"
                >
                  <FaGithub className="h-4 w-4" />
                  Source Code
                </a>
              )}
            </div>

            {project.techStack.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 border-t border-zinc-200 dark:border-zinc-800/90 pt-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mr-1">
                  Stack:
                </span>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200 bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-800 dark:border-zinc-800 dark:bg-[#16161a] dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Recessed Browser Preview Frame */}
          {project.coverImage && (
            <div className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] dark:shadow-xl">
              <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 dark:border-zinc-800/80 dark:bg-[#151519]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </div>
                <span className="font-mono text-[11px] text-zinc-500">
                  {project.liveUrl || project.slug}
                </span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full max-h-[540px] object-cover bg-zinc-100 dark:bg-zinc-950"
              />
            </div>
          )}

          {/* Additional Gallery Screenshots */}
          {project.galleryImages &&
            project.galleryImages.filter((img) => img && img.trim()).length >
              0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.galleryImages
                  .filter((img) => img && img.trim())
                  .map((img, idx) => (
                    <div
                      key={`${img}-${idx}`}
                      className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800/90 dark:bg-[#111114]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={`${project.title} screenshot ${idx + 1}`}
                        className="w-full aspect-[16/10] object-cover bg-zinc-100 dark:bg-zinc-950"
                      />
                    </div>
                  ))}
              </div>
            )}

          {/* TipTap Rich Case Study Card */}
          {project.content && (
            <div className="rounded-2xl border border-zinc-200/90 bg-white p-7 sm:p-10 shadow-sm dark:border-zinc-800/90 dark:bg-[#111114] dark:shadow-xl">
              <article
                className="tiptap-content text-zinc-700 dark:text-zinc-300 text-base"
                dangerouslySetInnerHTML={{ __html: project.content }}
              />
            </div>
          )}
        </div>
      </main>

      <Footer profile={profile} />
    </div>
  );
}
