import { BookOpen, Layers, SlidersHorizontal } from 'lucide-react'
import { CornerBrackets } from '@/components/corner-brackets'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const RULE_BARS = [
  { label: 'Dungeon Size', value: 82 },
  { label: 'Enemy Density', value: 48 },
  { label: 'Trap Frequency', value: 34 },
  { label: 'Lore Depth', value: 66 },
]

const MINI_FLOOR = [
  '.........',
  '.###.....',
  '.#E#.....',
  '.#.#####.',
  '.#...#L#.',
  '.#####.#.',
  '.......#.',
]

const LEGACY = [
  { label: 'Unlocks', mark: 'bg-primary' },
  { label: 'Story fragments', mark: 'border border-bone' },
  { label: 'Relic legacy', mark: 'bg-ember' },
]

const INSCRIPTION = [
  '113101101101001101',
  '101001013010010110',
  '012010110100113101',
  '110013010110101001',
  '001101101001011010',
]

const INSCRIPTION_COLORS: Record<string, string> = {
  '0': 'bg-border/60',
  '1': 'bg-primary/80',
  '2': 'bg-ember',
  '3': 'bg-bone/85',
}

function ParametricVisual() {
  return (
    <div
      aria-hidden="true"
      className="grid gap-5 border border-border/80 bg-background/60 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6"
    >
      <div>
        <p className="font-pixel text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Rule bars
        </p>
        <div className="mt-3 space-y-3">
          {RULE_BARS.map((rule) => (
            <div key={rule.label} className="grid grid-cols-[6.75rem_1fr] items-center gap-3">
              <span className="truncate font-pixel text-[10px] uppercase tracking-[0.04em] text-muted-foreground">
                {rule.label}
              </span>
              <span className="relative block h-1.5 bg-border/70">
                <span
                  className="absolute inset-y-0 left-0 bg-primary"
                  style={{ width: `${rule.value}%` }}
                />
                <span
                  className="absolute -top-[3px] size-2.5 -translate-x-1/2 bg-accent"
                  style={{ left: `${rule.value}%` }}
                />
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="justify-self-start sm:justify-self-end">
        <p className="font-pixel text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Assembled floor
        </p>
        <div className="mt-3 grid w-max grid-cols-9 gap-1">
          {MINI_FLOOR.flatMap((row, y) =>
            row.split('').map((cell, x) => (
              <span
                key={`${x}-${y}`}
                className={cn(
                  'size-3',
                  cell === '#'
                    ? 'bg-primary/75'
                    : cell === 'E'
                      ? 'bg-ember'
                      : cell === 'L'
                        ? 'bg-bone'
                        : 'bg-border/30',
                )}
              />
            )),
          )}
        </div>
      </div>
    </div>
  )
}

function LegacyVisual() {
  return (
    <ul
      aria-label="What carries over past death"
      className="divide-y divide-border/70 border border-border/80 bg-background/60"
    >
      {LEGACY.map((item) => (
        <li key={item.label} className="flex items-center justify-between gap-3 px-4 py-3">
          <span className="flex items-center gap-3 text-sm text-foreground">
            <span aria-hidden="true" className={cn('size-2.5 shrink-0', item.mark)} />
            {item.label}
          </span>
          <span className="shrink-0 font-pixel text-[10px] uppercase tracking-[0.1em] text-primary/80">
            Carries over
          </span>
        </li>
      ))}
    </ul>
  )
}

function LoreVisual() {
  return (
    <div className="relative border border-border/80 bg-background/60 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 font-pixel text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
        <span>Ruin wall</span>
        <span className="text-primary">Fragment</span>
      </div>
      <div aria-hidden="true" className="mt-4 space-y-1.5">
        {INSCRIPTION.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-1.5">
            {row.split('').map((glyph, cellIndex) => (
              <span
                key={cellIndex}
                className={cn('aspect-square flex-1', INSCRIPTION_COLORS[glyph])}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 border-t border-border/70 pt-3 font-pixel text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
        <span aria-hidden="true" className="size-1.5 bg-accent" />
        Hidden in ancient ruins
      </div>
    </div>
  )
}

export function Pillars() {
  return (
    <section
      id="pillars"
      aria-labelledby="pillars-title"
      className="relative scroll-mt-20 border-b border-border/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="pillars-title"
          eyebrow="Core Gameplay Pillars"
          title={
            <>
              Three systems that shape <span className="text-primary">every run.</span>
            </>
          }
          description="How the floor is built, what survives death, and what the ruins remember."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <article className="relative flex flex-col border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/35 sm:p-8 lg:col-span-7">
            <CornerBrackets className="text-primary/35" />
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-11 place-items-center border border-primary/30 bg-secondary text-primary">
                <SlidersHorizontal aria-hidden="true" className="size-5" />
              </span>
              <span className="font-pixel text-[10px] font-bold uppercase tracking-[0.16em] text-primary/80">
                Generation
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
              Parametric Generation
            </h3>
            <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
              Player-defined dungeon rules shape procedural layouts. Set the terms of the descent,
              then enter a floor built around them.
            </p>
            <div className="mt-auto pt-8">
              <ParametricVisual />
            </div>
          </article>

          <article className="relative flex flex-col border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/35 sm:p-8 lg:col-span-5">
            <CornerBrackets className="text-primary/35" />
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-11 place-items-center border border-primary/30 bg-secondary text-primary">
                <Layers aria-hidden="true" className="size-5" />
              </span>
              <span className="font-pixel text-[10px] font-bold uppercase tracking-[0.16em] text-primary/80">
                Carry-over
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
              Persistent Meta-Progression
            </h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
              Unlocks, story fragments, and relic legacy carry over past death. The run ends; what
              you carried into it does not.
            </p>
            <div className="mt-auto pt-8">
              <LegacyVisual />
            </div>
          </article>

          <article className="relative border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/35 sm:p-8 lg:col-span-12">
            <CornerBrackets className="text-primary/35" />
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="grid size-11 place-items-center border border-primary/30 bg-secondary text-primary">
                    <BookOpen aria-hidden="true" className="size-5" />
                  </span>
                  <span className="font-pixel text-[10px] font-bold uppercase tracking-[0.16em] text-primary/80">
                    Lore
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
                  Subterranean Lore
                </h3>
                <p className="mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
                  Fragmented environmental storytelling hidden in ancient ruins. The dungeon never
                  explains itself outright; it leaves pieces behind for those who look.
                </p>
              </div>
              <LoreVisual />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
