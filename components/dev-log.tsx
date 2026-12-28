import { CornerBrackets } from '@/components/corner-brackets'
import { SectionHeading } from '@/components/section-heading'

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Read the rule set',
    body: 'The four pre-run parameters form the input for the build.',
  },
  {
    step: '02',
    title: 'Run modular generators',
    body: 'Separate C# modules own individual parts of generation, so each concern can change in isolation.',
  },
  {
    step: '03',
    title: 'Assemble the floor',
    body: 'Module output is combined into a dungeon that is ready for the run.',
  },
]

const TEST_FOCUS = ['Rule boundaries', 'Module behavior', 'Edge cases']

export function DevLog() {
  return (
    <section
      id="devlog"
      aria-labelledby="devlog-title"
      className="relative scroll-mt-20 border-b border-border/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="devlog-title"
          eyebrow="Dev Log & Architecture"
          title={
            <>
              Modular by design. <span className="text-primary">Tested at the seams.</span>
            </>
          }
          description="The Devoid dungeon generator is built in C# as a set of composable modules, with unit test suites standing guard over the rules that drive them."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-w-0 border border-border bg-card p-6 sm:p-8">
            <CornerBrackets className="text-primary/35" />
            <div className="flex items-center justify-between gap-4">
              <p className="font-pixel text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                Generation pipeline
              </p>
              <p className="font-pixel text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                C# · modular
              </p>
            </div>

            <ol className="mt-7">
              {PIPELINE_STAGES.map((stage, index) => (
                <li
                  key={stage.step}
                  className="relative grid grid-cols-[auto_1fr] gap-4 pb-7 last:pb-0"
                >
                  {index < PIPELINE_STAGES.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-4 top-8 h-[calc(100%-2rem)] w-px -translate-x-1/2 bg-border"
                    />
                  ) : null}
                  <span className="relative z-10 grid size-8 place-items-center border border-primary/40 bg-secondary font-pixel text-[10px] font-bold text-primary">
                    {stage.step}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{stage.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{stage.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 border border-primary/25 bg-background/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-pixel text-[10px] font-bold uppercase tracking-[0.16em] text-primary">
                  Unit test suites
                </p>
                <p className="font-pixel text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Guardrail
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Tests target the generator one module at a time and probe rule edge cases, keeping
                the pipeline safe to extend.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Unit test focus areas">
                {TEST_FOCUS.map((focus) => (
                  <li
                    key={focus}
                    className="border border-border bg-secondary/60 px-2.5 py-1.5 font-pixel text-[10px] uppercase tracking-[0.08em] text-foreground/85"
                  >
                    {focus}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative flex min-w-0 flex-col border border-border bg-card">
            <CornerBrackets className="text-primary/35" />
            <div className="flex items-center justify-between gap-3 border-b border-border bg-secondary/40 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2 bg-ember" />
                  <span className="size-2 bg-primary" />
                  <span className="size-2 bg-border" />
                </span>
                <span className="font-pixel text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                  DungeonRules.cs
                </span>
              </div>
              <span className="font-pixel text-[10px] uppercase tracking-[0.14em] text-primary/80">
                Sketch
              </span>
            </div>

            <div className="min-w-0 flex-1 overflow-x-auto p-5 sm:p-7">
              <pre
                aria-label="Illustrative C# architecture sketch"
                className="font-mono text-xs leading-6 text-bone/90 sm:text-[13px]"
              >
                <code>
                  <span className="text-muted-foreground">
                    {'// The four rules set before every run.\n'}
                  </span>
                  <span className="text-primary">{'public sealed record'}</span>
                  {
                    ' DungeonRules(\n    int DungeonSize,\n    int EnemyDensity,\n    int TrapFrequency,\n    int LoreDepth);\n\n'
                  }
                  <span className="text-muted-foreground">
                    {'// Each module owns one part of the build.\n'}
                  </span>
                  <span className="text-primary">{'public interface'}</span>
                  {
                    ' IGenerationModule\n{\n    void Apply(\n        DungeonDraft draft,\n        DungeonRules rules);\n}'
                  }
                </code>
              </pre>
            </div>

            <div className="border-t border-border bg-background/40 px-5 py-4 sm:px-7">
              <p className="text-sm leading-relaxed text-muted-foreground">
                An illustrative sketch of the architecture shape, not a verbatim source listing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
