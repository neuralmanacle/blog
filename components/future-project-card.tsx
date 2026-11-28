import Link from "next/link"
import Image from "next/image"

export function FutureProjectCard() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <article className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-[0_0_0_1px_rgba(247,185,4,0.04)]">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-2/3 opacity-[0.28]">
          <Image
            src="/buss_logo.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 60vw"
            className="object-contain object-right"
            aria-hidden="true"
          />
        </div>
        <div className="relative mb-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full border border-transparent bg-[length:200%_100%] bg-clip-text [background-image:var(--site-accent)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-transparent">
            In Development
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            Project
          </span>
        </div>

        <h3 className="relative text-2xl font-semibold tracking-tight text-foreground">
          Buss — Automotive Audio Middleware
        </h3>

        <div className="mt-4 text-sm text-gradient-secondary">
          <span className="font-medium uppercase tracking-[0.22em] text-transparent bg-[length:200%_100%] bg-clip-text [background-image:var(--site-accent)]">Repository</span>
          <a
            href="https://github.com/neuralmanacle/buss"
            target="_blank"
            rel="noreferrer"
            className="mt-2 block break-all text-base text-foreground transition-colors hover:text-transparent hover:bg-[length:200%_100%] hover:bg-clip-text hover:[background-image:var(--site-accent)]"
          >
            https://github.com/neuralmanacle/buss
          </a>
        </div>

        <p className="mt-5 text-base leading-7 text-muted-foreground">
          Automotive audio middleware for real-time audio processing,
          multichannel routing, audio policy and embedded systems integration.
        </p>

        <ul className="mt-5 flex flex-wrap gap-2 text-sm text-foreground">
          {[
            "C++",
            "CMake",
            "DSP",
            "Real-time Audio",
            "Embedded Linux",
          ].map((item) => (
            <li key={item} className="rounded-full border border-border bg-secondary px-2.5 py-1.5 text-foreground">
              {item}
            </li>
          ))}
        </ul>

        <Link
          href="/projects/buss"
          className="mt-6 inline-flex items-center rounded-lg border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-transparent hover:text-[#0D0D0D] hover:[background-image:var(--site-accent)]"
        >
          Project &amp; articles
        </Link>
      </article>

      <article className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-[0_0_0_1px_rgba(247,185,4,0.04)]">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-3/5 opacity-[0.12]">
          <Image
            src="/drizel_logo_hollow.png"
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 60vw"
            className="object-contain object-right"
            aria-hidden="true"
          />
        </div>
        <div className="relative mb-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full border border-transparent bg-[length:200%_100%] bg-clip-text [background-image:var(--site-accent)] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.28em] text-transparent">
            In Development
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            Project
          </span>
        </div>

        <div className="relative mb-5 overflow-hidden rounded-xl border border-border bg-black">
          <video
            src="/v1%20drizel.mp4"
            autoPlay
            loop
            muted
            playsInline
            controls
            preload="metadata"
            className="aspect-video w-full object-cover"
            aria-label="Drizel v1 demo"
          />
        </div>

        <h3 className="relative text-2xl font-semibold tracking-tight text-foreground">
          Drizel — Granular Synthesizer
        </h3>

        <div className="mt-4 text-sm text-gradient-secondary">
          <span className="font-medium uppercase tracking-[0.22em] text-transparent bg-[length:200%_100%] bg-clip-text [background-image:var(--site-accent)]">Repository</span>
          <a
            href="https://github.com/neuralmanacle/drizel"
            target="_blank"
            rel="noreferrer"
            className="mt-2 block break-all text-base text-foreground transition-colors hover:text-transparent hover:bg-[length:200%_100%] hover:bg-clip-text hover:[background-image:var(--site-accent)]"
          >
            https://github.com/neuralmanacle/drizel
          </a>
        </div>

        <p className="mt-5 text-base leading-7 text-muted-foreground">
          A JUCE-based granular synthesizer exploring real-time grain scheduling,
          expressive texture generation, and experimental sound design.
        </p>

        <ul className="mt-5 flex flex-wrap gap-2 text-sm text-foreground">
          {[
            "C++",
            "JUCE",
            "DSP",
            "Real-time Audio",
            "Granular Synthesis",
          ].map((item) => (
            <li key={item} className="rounded-full border border-border bg-secondary px-2.5 py-1.5 text-foreground">
              {item}
            </li>
          ))}
        </ul>

        <Link
          href="/projects/drizel"
          className="mt-6 inline-flex items-center rounded-lg border border-neutral-700 px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:border-transparent hover:text-[#0D0D0D] hover:[background-image:var(--site-accent)]"
        >
          Project &amp; articles
        </Link>
      </article>
    </div>
  )
}
