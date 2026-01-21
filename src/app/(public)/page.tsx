import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui";

export default async function HomePage() {
  const supabase = await createClient();

  // Fetch featured works
  const { data: featuredWorks } = await supabase
    .from("works")
    .select("*")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        {/* 3D Canvas placeholder - will be filled by feature/r3f-basic branch */}
        <div className="canvas-container" id="hero-canvas" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            3D Web Experiences
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Explore immersive 3D projects built with React Three Fiber, WebGL,
            and modern web technologies.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/works"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-foreground px-8 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              View Works
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-gray-300 bg-transparent px-8 text-sm font-medium transition-colors hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Featured Works Section */}
      {featuredWorks && featuredWorks.length > 0 && (
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold">Featured Works</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Selected projects showcasing various 3D techniques
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredWorks.map((work) => (
                <Link key={work.id} href={`/works/${work.slug}`}>
                  <Card
                    variant="outline"
                    className="group h-full transition-all hover:border-gray-400 hover:shadow-lg"
                  >
                    {work.thumbnail_url && (
                      <div className="relative aspect-video overflow-hidden rounded-t-xl">
                        <img
                          src={work.thumbnail_url}
                          alt={work.title}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <CardTitle className="mb-2">{work.title}</CardTitle>
                      <CardDescription>{work.description}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/works"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
              >
                View all works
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
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="border-t border-gray-200 py-24 dark:border-gray-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Technology Stack</h2>
            <p className="text-gray-600 dark:text-gray-400">
              Modular features available through git branches
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              title="React Three Fiber"
              description="Declarative 3D graphics with React"
              branch="feature/r3f-basic"
            />
            <FeatureCard
              title="Custom Shaders"
              description="GLSL shader integration"
              branch="feature/shaders"
            />
            <FeatureCard
              title="Particle Systems"
              description="GPU-accelerated particles"
              branch="feature/particles"
            />
            <FeatureCard
              title="Physics"
              description="Rapier physics engine"
              branch="feature/physics"
            />
            <FeatureCard
              title="Audio"
              description="Web Audio API integration"
              branch="feature/audio"
            />
            <FeatureCard
              title="Scroll Animations"
              description="GSAP + ScrollTrigger"
              branch="feature/scroll"
            />
            <FeatureCard
              title="Post Processing"
              description="Visual effects & filters"
              branch="feature/post-processing"
            />
            <FeatureCard
              title="WebXR"
              description="AR/VR experiences"
              branch="feature/webxr"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureCard({
  title,
  description,
  branch,
}: {
  title: string;
  description: string;
  branch: string;
}) {
  return (
    <Card variant="outline" className="transition-colors hover:border-gray-400">
      <CardContent className="p-6">
        <h3 className="mb-2 font-semibold">{title}</h3>
        <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">
          {description}
        </p>
        <code className="rounded bg-gray-100 px-2 py-1 text-xs dark:bg-gray-800">
          {branch}
        </code>
      </CardContent>
    </Card>
  );
}
