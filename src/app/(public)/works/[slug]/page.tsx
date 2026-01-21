import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Metadata } from "next";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: work } = await supabase
    .from("works")
    .select("title, description")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (!work) {
    return {
      title: "Work Not Found | 3D Portfolio",
    };
  }

  return {
    title: `${work.title} | 3D Portfolio`,
    description: work.description || undefined,
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  // Fetch work with its models
  const { data: work, error } = await supabase
    .from("works")
    .select(
      `
      *,
      models (*)
    `
    )
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (error || !work) {
    notFound();
  }

  // Track analytics (optional)
  await supabase.from("analytics").insert({
    work_id: work.id,
    event_type: "view",
    metadata: {},
  });

  const metadata = work.metadata as Record<string, unknown> | null;

  return (
    <div className="min-h-screen">
      {/* 3D Canvas Section - Full viewport height */}
      <section className="relative h-screen w-full">
        {/* 3D Scene will be rendered here by feature/r3f-basic branch */}
        <div
          className="canvas-container interactive"
          id={`work-canvas-${work.id}`}
          data-models={JSON.stringify(work.models)}
        />

        {/* Overlay with back button */}
        <div className="absolute left-0 top-0 z-10 p-6">
          <Link
            href="/works"
            className="inline-flex items-center gap-2 rounded-lg bg-white/80 px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white dark:bg-gray-900/80 dark:hover:bg-gray-900"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Works
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
          <svg
            className="h-6 w-6 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Work Details Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <h1 className="text-4xl font-bold">{work.title}</h1>
            {work.is_featured && (
              <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                Featured
              </span>
            )}
          </div>
          <time
            dateTime={work.created_at}
            className="text-gray-500 dark:text-gray-400"
          >
            {new Date(work.created_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>
        </div>

        {work.description && (
          <div className="prose prose-gray max-w-none dark:prose-invert">
            <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-400">
              {work.description}
            </p>
          </div>
        )}

        {/* Metadata/Tags */}
        {metadata && (
          <div className="mt-8 space-y-4">
            {metadata.technologies && Array.isArray(metadata.technologies) && (
              <div>
                <h3 className="mb-2 text-sm font-medium text-gray-500">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {metadata.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className="rounded-full bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {metadata.tags && Array.isArray(metadata.tags) && (
              <div>
                <h3 className="mb-2 text-sm font-medium text-gray-500">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {metadata.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            <div className="flex gap-4 pt-4">
              {metadata.demoUrl && typeof metadata.demoUrl === "string" && (
                <a
                  href={metadata.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
                >
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                  Live Demo
                </a>
              )}
              {metadata.githubUrl && typeof metadata.githubUrl === "string" && (
                <a
                  href={metadata.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
                >
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  Source Code
                </a>
              )}
            </div>
          </div>
        )}

        {/* Models Info (for development) */}
        {work.models && work.models.length > 0 && (
          <div className="mt-12 rounded-xl border border-gray-200 p-6 dark:border-gray-800">
            <h3 className="mb-4 font-semibold">3D Models</h3>
            <div className="space-y-3">
              {work.models.map((model) => (
                <div
                  key={model.id}
                  className="flex items-center justify-between rounded-lg bg-gray-50 p-3 dark:bg-gray-900"
                >
                  <div>
                    <p className="font-medium">{model.name}</p>
                    <p className="text-sm text-gray-500">
                      {model.file_type?.toUpperCase()} •{" "}
                      {model.file_size
                        ? `${(model.file_size / 1024 / 1024).toFixed(2)} MB`
                        : "Unknown size"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
