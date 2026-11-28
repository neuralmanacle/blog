"use client"

import Link from "next/link"
import RevealOnView from "@/components/reveal-on-view"
import ArticleTags from "@/components/article-tags"

export default function ArticlePage() {
  return (
    <main className="relative z-10 min-h-screen text-neutral-200">
      <div className="relative mx-auto w-full max-w-2xl px-4 py-20">
        <article className="prose prose-neutral dark:prose-invert max-w-none">
          <RevealOnView intensity="soft">
            <div className="space-y-6">
              <Link
                href="/"
                className="text-xs font-mono text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 transition-colors hover:text-emerald-100 hover:decoration-emerald-200"
              >
                ← Back
              </Link>

              <p className="text-sm font-mono text-neutral-500 dark:text-white/40">
                November 28, 2026
              </p>

              <h1 className="article-header text-3xl font-semibold tracking-tight font-mono leading-tight text-transparent bg-[length:200%_100%] bg-clip-text [background-image:linear-gradient(90deg,#a7f3d0_0%,#4ade80_28%,#bbf7d0_65%,#86efac_100%)]">
                Introducing Buss: Exploring Automotive Audio
              </h1>

              <p className="text-2xl leading-relaxed text-neutral-500 dark:text-neutral-400 font-mono italic">
                A hands-on journey into C++, real-time DSP, audio middleware and embedded systems.
              </p>

              <div className="border-t border-neutral-200 dark:border-neutral-800 my-6" />

              <div className="space-y-6 text-neutral-700 dark:text-neutral-300 font-mono text-2xl leading-relaxed">
                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Introduction</h2>
                <p>
                  My journey into audio software engineering began with music. As a musician and programmer, I&apos;ve always been curious about what happens beneath the surface of the tools we use to create and manipulate sound.
                </p>
                <p>
                  While my previous work has largely revolved around audio plugins and synthesis, I&apos;ve become increasingly interested in how audio operates within larger, more complex systems — particularly automotive and embedded environments.
                </p>
                <p>
                  How does a vehicle manage multiple audio sources simultaneously? How are navigation instructions prioritised over music? How is audio distributed across different zones? How do these systems operate within strict latency, memory and computational constraints?
                </p>
                <p>
                  These questions led me to <strong className="text-neutral-900 dark:text-neutral-100">Buss</strong>.
                </p>

                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">What is Buss?</h2>
                <p>
                  Buss is an independent C++ engineering project exploring the architecture and implementation of automotive audio systems.
                </p>
                <p>
                  Rather than building a production-ready automotive platform, my objective is to develop a practical understanding of the individual components that constitute one, gradually integrating them into a modular audio engine.
                </p>
                <p>The project will explore:</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Real-time digital signal processing</li>
                  <li>Multichannel audio routing and mixing</li>
                  <li>Audio policy and priority management</li>
                  <li>Audio middleware and hardware abstraction</li>
                  <li>Embedded Linux and operating system fundamentals</li>
                  <li>Performance optimisation and system validation</li>
                </ul>
                <p>Buss is as much a learning framework as it is a software project.</p>

                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Proposed System Architecture</h2>
                <p>
                  The architectural direction of Buss is centred around modularity, platform independence and separation of responsibilities.
                </p>
                <p>
                  The intention is to keep the core audio processing engine independent of the underlying operating system and hardware.
                </p>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">1. Audio Input Layer</h3>
                <p>
                  Responsible for receiving and managing audio streams from different sources, including media playback, navigation prompts, voice communication and system notifications.
                </p>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">2. Audio Policy and Routing Layer</h3>
                <p>
                  Responsible for determining how audio streams interact within the system.
                </p>
                <p>This layer will explore:</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Stream prioritisation</li>
                  <li>Audio focus management</li>
                  <li>Priority-based ducking</li>
                  <li>Multichannel routing</li>
                  <li>Audio zone management</li>
                </ul>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">3. Core DSP Engine</h3>
                <p>
                  The central signal processing component of Buss, implemented in modern C++.
                </p>
                <p>The engine will progressively incorporate:</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Gain and volume control</li>
                  <li>FIR and IIR filters</li>
                  <li>Parametric equalisation</li>
                  <li>Dynamic range processing</li>
                  <li>Delay and time alignment</li>
                  <li>Multichannel mixing</li>
                </ul>
                <p>
                  A major focus will be understanding the mathematical foundations behind these algorithms rather than simply relying on existing libraries.
                </p>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">4. Platform Abstraction Layer</h3>
                <p>
                  An interface between the audio engine and platform-specific audio infrastructure.
                </p>
                <p>
                  Initially, Buss will be developed and tested in a desktop environment, with subsequent exploration of Linux audio interfaces such as ALSA and eventual deployment on ARM-based embedded hardware.
                </p>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">5. Diagnostics and Validation</h3>
                <p>
                  An engineering layer dedicated to evaluating system behaviour through automated tests, performance benchmarks, latency measurements, memory profiling and error handling.
                </p>

                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Learning Roadmap</h2>
                <p>I&apos;ve structured the development of Buss around six progressive stages.</p>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Phase I — Modern C++ and Systems Programming</h3>
                <p>Strengthening the foundations required to build reliable audio software.</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Memory management and RAII</li>
                  <li>Data structures and memory layout</li>
                  <li>Concurrency and multithreading</li>
                  <li>CMake and cross-platform build systems</li>
                  <li>Unit testing and debugging</li>
                  <li>Real-time programming constraints</li>
                </ul>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Phase II — Digital Signal Processing</h3>
                <p>Developing DSP algorithms from their mathematical foundations and validating their behaviour.</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Discrete-time signals and systems</li>
                  <li>Sampling and quantisation</li>
                  <li>Convolution and frequency-domain analysis</li>
                  <li>Fourier transforms</li>
                  <li>Digital filter design</li>
                  <li>Audio dynamics and signal mixing</li>
                </ul>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Phase III — Automotive Audio Architecture</h3>
                <p>Understanding how audio is organised and managed within automotive environments.</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Audio signal flow</li>
                  <li>Multichannel routing</li>
                  <li>Audio focus and stream prioritisation</li>
                  <li>Zonal audio</li>
                  <li>Navigation and media interaction</li>
                  <li>Automotive infotainment architecture</li>
                </ul>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Phase IV — Operating Systems and Audio Middleware</h3>
                <p>Exploring the relationship between audio software and the underlying operating system.</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Linux audio architecture and ALSA</li>
                  <li>Process and thread scheduling</li>
                  <li>Inter-process communication</li>
                  <li>Ring buffers and lock-free communication</li>
                  <li>Hardware abstraction</li>
                  <li>Android Automotive and QNX audio architecture</li>
                </ul>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Phase V — Embedded Audio Systems</h3>
                <p>Moving beyond desktop development towards hardware-constrained environments.</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>ARM architecture</li>
                  <li>Cross-compilation and deployment</li>
                  <li>PCM and I2S audio interfaces</li>
                  <li>Fixed-point and floating-point DSP</li>
                  <li>Embedded memory constraints</li>
                  <li>SIMD and algorithm optimisation</li>
                </ul>

                <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">Phase VI — Integration and Validation</h3>
                <p>Bringing the individual components together into a demonstrable audio system.</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Simulated automotive audio scenarios</li>
                  <li>End-to-end latency measurement</li>
                  <li>CPU and memory benchmarking</li>
                  <li>Automated regression testing</li>
                  <li>Fault handling</li>
                  <li>Architecture documentation</li>
                </ul>

                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Engineering Principles</h2>
                <p>Throughout the development of Buss, I intend to follow a few fundamental principles:</p>
                <ul className="list-disc space-y-2 pl-6 marker:text-emerald-300">
                  <li>Understand the problem before implementing the solution.</li>
                  <li>Keep the real-time audio path free from unnecessary allocations and blocking operations.</li>
                  <li>Separate platform-specific infrastructure from core processing logic.</li>
                  <li>Validate algorithms through measurable results.</li>
                  <li>Document engineering decisions, trade-offs and failures.</li>
                </ul>
                <p>
                  The objective is not simply to make the system work, but to understand why it works, where it fails and how it can be improved.
                </p>

                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">System Architecture</h2>
                <pre className="overflow-x-auto rounded-xl border border-neutral-800 bg-neutral-950/70 p-5 text-sm leading-6 text-emerald-200">
{`     Media · Navigation · Calls · Alerts
                     │
                     ▼
          ┌─────────────────────┐
          │    Audio Sources    │
          └──────────┬──────────┘
                     ▼
          ┌─────────────────────┐
          │  Policy & Routing   │
          │  Priority · Zones   │
          └──────────┬──────────┘
                     ▼
          ┌─────────────────────┐
          │   Core DSP Engine   │
          │ Filters · EQ · Mix  │
          └──────────┬──────────┘
                     ▼
          ┌─────────────────────┐
          │ Platform Abstraction│
          │   Linux · ALSA      │
          └──────────┬──────────┘
                     ▼
          ┌─────────────────────┐
          │    Audio Output     │
          └─────────────────────┘`}
                </pre>
                <p className="text-sm italic text-neutral-500">
                  Figure 1. Buss — proposed high-level system architecture.
                </p>
                <p>
                  Buss follows a modular, layered architecture that separates audio policy, real-time signal processing and platform-specific infrastructure, allowing the core DSP engine to remain independent of the underlying hardware and operating system.
                </p>

                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Building in Public</h2>
                <p>
                  Buss is part of Neural Manacle, my independent engineering and creative space.
                </p>
                <p>
                  I&apos;ll be documenting the development process through technical articles, source code, architectural diagrams, experiments and demonstrations.
                </p>
                <p>
                  I&apos;m particularly interested in connecting with engineers working in automotive audio, embedded systems, DSP and audio middleware. As I continue developing Buss and pursue professional opportunities in this domain, I would genuinely appreciate industry perspectives, technical feedback and conversations.
                </p>
                <p>
                  There is a considerable amount to learn, and I&apos;m looking forward to the process.
                </p>
                <p>
                  <strong className="text-neutral-900 dark:text-neutral-100">Source code:</strong>{" "}
                  <a
                    href="https://github.com/neuralmanacle/buss"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-emerald-300 underline decoration-emerald-400/60 underline-offset-4 transition-colors hover:text-emerald-100 hover:decoration-emerald-200"
                  >
                    github.com/neuralmanacle/buss
                  </a>
                </p>
                <p className="italic">More to come.</p>
              </div>

              <ArticleTags />

              <div className="pt-12 border-t border-neutral-200 dark:border-neutral-800">
                <Link
                  href="/"
                  className="text-sm font-mono text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 transition-colors hover:text-emerald-100 hover:decoration-emerald-200"
                >
                  ← Back to Index
                </Link>
              </div>
            </div>
          </RevealOnView>
        </article>
      </div>
    </main>
  )
}
