import { readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Metadata } from "next"
import Link from "next/link"
import ArticleTags from "@/components/article-tags"
import MarkdownArticleContent from "@/components/markdown-article-content"
import RevealOnView from "@/components/reveal-on-view"
import VideoExplanation from "@/components/video-explanation"

const title =
  "Buss — Step 01: Establishing the Foundation of an Automotive Audio Middleware Platform"
const description =
  "Exploring modern C++, digital audio representation, memory management and systems engineering from first principles."

const articleSource = join(
  process.cwd(),
  "drafts",
  "buss01-foundation.md",
)

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/articles/buss-step-01-foundation",
  },
}

export default async function ArticlePage() {
  const markdown = await readFile(articleSource, "utf8")
  const body = markdown.replace(
    `# ${title}\n\n*${description}*\n\n`,
    "",
  )

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-20">
      <article className="prose prose-neutral dark:prose-invert max-w-none">
        <RevealOnView intensity="soft">
          <div className="space-y-6">
            <Link
              href="/"
              className="text-xs text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-neutral-200 font-mono"
            >
              ← Back
            </Link>

            <p className="text-sm font-mono text-neutral-500 dark:text-white/40">
              November 29, 2026
            </p>

            <h1 className="article-header text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white font-mono">
              {title}
            </h1>

            <p className="text-2xl text-neutral-500 dark:text-neutral-400 font-mono italic leading-relaxed">
              {description}
            </p>

            <div className="my-6 border-t border-neutral-200 dark:border-neutral-800" />

            <MarkdownArticleContent source={body} />
            <VideoExplanation
              videoId="2aXbAdD_YJk"
              startAtSeconds={269}
              title="Buss Step 01: Establishing the Foundation"
            />
            <ArticleTags />
          </div>
        </RevealOnView>
      </article>
    </main>
  )
}
