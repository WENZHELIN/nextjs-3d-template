import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button, Card, CardContent } from "@/components/ui";

export const metadata = {
  title: "Works | 3D Portfolio Admin",
};

export default async function WorksAdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: works } = await supabase
    .from("works")
    .select("*")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Works</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your portfolio works
          </p>
        </div>
        <Link href="/dashboard/works/new">
          <Button>
            <svg
              className="mr-2 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Work
          </Button>
        </Link>
      </div>

      {works && works.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((work) => (
            <Link key={work.id} href={`/dashboard/works/${work.id}`}>
              <Card className="h-full transition-all hover:shadow-lg">
                {work.thumbnail_url ? (
                  <div className="aspect-video overflow-hidden rounded-t-xl">
                    <img
                      src={work.thumbnail_url}
                      alt={work.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-video items-center justify-center rounded-t-xl bg-gray-100 dark:bg-gray-800">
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
                )}
                <CardContent className="p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="font-semibold">{work.title}</h3>
                    <div className="flex gap-1">
                      {work.is_featured && (
                        <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                          Featured
                        </span>
                      )}
                      {work.is_published ? (
                        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                          Published
                        </span>
                      ) : (
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                          Draft
                        </span>
                      )}
                    </div>
                  </div>
                  {work.description && (
                    <p className="line-clamp-2 text-sm text-gray-500">
                      {work.description}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(work.created_at).toLocaleDateString()}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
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
            <p className="mt-2 text-gray-500">
              Get started by creating your first work.
            </p>
            <Link href="/dashboard/works/new" className="mt-4 inline-block">
              <Button>Create Work</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
