import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui";

export const metadata = {
  title: "Works | 3D Portfolio",
  description: "Browse all 3D web experiences and projects",
};

export default async function WorksPage() {
  const supabase = await createClient();

  const { data: works, error } = await supabase
    .from("works")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching works:", error);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="mb-4 text-4xl font-bold">Works</h1>
        <p className="max-w-2xl text-gray-600 dark:text-gray-400">
          Explore a collection of 3D web experiences, interactive visualizations,
          and creative experiments.
        </p>
      </div>

      {works && works.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <Link key={work.id} href={`/works/${work.slug}`}>
              <Card
                variant="outline"
                className="group h-full transition-all hover:border-gray-400 hover:shadow-lg"
              >
                {work.thumbnail_url ? (
                  <div className="relative aspect-video overflow-hidden rounded-t-xl">
                    <img
                      src={work.thumbnail_url}
                      alt={work.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video overflow-hidden rounded-t-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900">
                    <div className="flex h-full items-center justify-center">
                      <svg
                        className="h-12 w-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                      </svg>
                    </div>
                  </div>
                )}
                <CardContent className="p-6">
                  <div className="mb-2 flex items-center gap-2">
                    <CardTitle>{work.title}</CardTitle>
                    {work.is_featured && (
                      <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                        Featured
                      </span>
                    )}
                  </div>
                  {work.description && (
                    <CardDescription className="line-clamp-2">
                      {work.description}
                    </CardDescription>
                  )}
                  <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                    <time dateTime={work.created_at}>
                      {new Date(work.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 p-12 text-center dark:border-gray-700">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
          <h3 className="mt-4 text-lg font-semibold">No works yet</h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Check back soon for new 3D projects and experiments.
          </p>
        </div>
      )}
    </div>
  );
}
