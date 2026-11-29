type FlowchartProps = {
  source: string
}

export default function Flowchart({ source }: FlowchartProps) {
  const stages = source
    .trim()
    .split(/\n\s*(?:-->|→|↓)\s*\n/)
    .map((stage) =>
      stage
        .split(/\r?\n/)
        .map((node) => node.trim())
        .filter(Boolean),
    )
    .filter((stage) => stage.length > 0)

  const description = stages.flat().join(" → ")

  return (
    <figure className="my-8 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-white/10 dark:bg-white/5 sm:p-6">
      <div
        role="img"
        aria-label={`Flowchart: ${description}`}
        className="flex flex-col items-center gap-3"
      >
        {stages.map((stage, stageIndex) => (
          <div
            key={`${stageIndex}-${stage.join("-")}`}
            className="flex w-full flex-col items-center gap-3"
          >
            <div className="flex max-w-full flex-wrap justify-center gap-3">
              {stage.map((node) => (
                <div
                  key={node}
                  className="rounded-xl border border-emerald-700/20 bg-white px-4 py-3 text-center font-mono text-sm leading-5 text-neutral-800 shadow-sm dark:border-emerald-300/20 dark:bg-black/20 dark:text-neutral-100"
                >
                  {node}
                </div>
              ))}
            </div>
            {stageIndex < stages.length - 1 && (
              <span
                aria-hidden="true"
                className="text-2xl leading-none text-emerald-700 dark:text-emerald-300"
              >
                ↓
              </span>
            )}
          </div>
        ))}
      </div>
    </figure>
  )
}
