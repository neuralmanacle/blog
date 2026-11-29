import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { articles } from "@/lib/articles"

export const metadata: Metadata = {
  title: "Buss — Automotive Audio Middleware",
  description:
    "Explore Buss, an automotive audio middleware project for real-time processing, multichannel routing, and embedded systems.",
  alternates: {
    canonical: "/projects/buss",
  },
  openGraph: {
    title: "Buss — Automotive Audio Middleware",
    description:
      "An independent C++ project exploring automotive audio architecture, DSP, routing, middleware, and embedded Linux.",
    url: "/projects/buss",
    siteName: "Neural Manacle",
    type: "website",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Buss — Automotive Audio Middleware",
    description:
      "An independent C++ project exploring automotive audio architecture, DSP, routing, middleware, and embedded Linux.",
    images: ["/logo.png"],
  },
}

const bussArticleHrefs = new Set([
  "/articles/introducing-buss",
  "/articles/buss-step-01-foundation",
])

const bussArticles = articles.filter(
  (article) => article.href && bussArticleHrefs.has(article.href),
)

export default function BussProjectPage() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-5xl px-6 py-16 sm:px-8 sm:py-20">
      <Link
        href="/#projects"
        className="text-sm text-neutral-400 transition-colors hover:text-neutral-100"
      >
        ← Back to projects
      </Link>

      <header className="relative mt-8 overflow-hidden rounded-2xl border border-border bg-card p-6 text-card-foreground sm:p-10">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-[0.16]">
          <Image
            src="/buss_logo.png"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 480px, 50vw"
            className="object-contain object-right"
            aria-hidden="true"
          />
        </div>
        <div className="relative max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-gradient-secondary">
            Project · In Development
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Buss — Automotive Audio Middleware
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            An independent C++ project exploring automotive audio architecture,
            multichannel signal routing, real-time DSP, audio middleware and
            embedded Linux systems.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://github.com/neuralmanacle/buss"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg border border-transparent px-4 py-2 text-sm font-semibold text-[#0D0D0D] [background-image:var(--site-accent)]"
            >
              View source on GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/neuralmanacle"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-neutral-500"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </header>

      <section className="mt-14" aria-labelledby="articles-heading">
        <div className="mb-5">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-gradient-secondary">
            Build log
          </p>
          <h2
            id="articles-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-foreground"
          >
            Articles about Buss
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
            Follow the project from its architecture and first principles through
            DSP, routing, middleware and embedded implementation.
          </p>
        </div>

        <ol className="divide-y divide-border border-y border-border">
          {bussArticles.map((article, index) => (
            <li key={article.href} className="py-6">
              <p className="font-mono text-xs tracking-wide text-muted-foreground">
                {article.date} · {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-foreground sm:text-2xl">
                <Link
                  href={article.href}
                  className="transition-colors hover:text-transparent hover:bg-[length:200%_100%] hover:bg-clip-text hover:[background-image:var(--site-accent)]"
                >
                  {article.title}
                </Link>
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
                {article.takeaway}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  )
}
