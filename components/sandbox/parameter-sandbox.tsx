'use client'

import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { RotateCcw, Shuffle } from 'lucide-react'
import { CornerBrackets } from '@/components/corner-brackets'
import { SectionHeading } from '@/components/section-heading'
import { generateDungeon, type DungeonParams } from '@/lib/dungeon'
import { cn } from '@/lib/utils'
import { DungeonCanvas } from './dungeon-canvas'

const DEFAULT_PARAMS: DungeonParams = {
  size: 58,
  enemyDensity: 46,
  trapFrequency: 40,
  loreDepth: 56,
}

const PRESETS: Array<{ name: string; params: DungeonParams }> = [
  { name: 'Balanced', params: DEFAULT_PARAMS },
  { name: 'Deep Lore', params: { size: 76, enemyDensity: 34, trapFrequency: 30, loreDepth: 92 } },
  { name: 'Gauntlet', params: { size: 52, enemyDensity: 92, trapFrequency: 86, loreDepth: 18 } },
]

const INITIAL_SEED = 0x7f3a

interface ParamDefinition {
  key: keyof DungeonParams
  id: string
  label: string
  description: string
  low: string
  high: string
}

const PARAMS: ParamDefinition[] = [
  {
    key: 'size',
    id: 'dungeon-size',
    label: 'Dungeon Size',
    description: 'More rooms and longer corridors stretch the floor plan.',
    low: 'Compact',
    high: 'Labyrinthine',
  },
  {
    key: 'enemyDensity',
    id: 'enemy-density',
    label: 'Enemy Density',
    description: 'Packs more hostile encounters into the rooms.',
    low: 'Sparse',
    high: 'Swarming',
  },
  {
    key: 'trapFrequency',
    id: 'trap-frequency',
    label: 'Trap Frequency',
    description: 'Scatters more hazards through chambers and paths.',
    low: 'Quiet',
    high: 'Lethal',
  },
  {
    key: 'loreDepth',
    id: 'lore-depth',
    label: 'Lore Depth',
    description: 'Buries more story fragments in the ruins.',
    low: 'Surface',
    high: 'Buried',
  },
]

const LEGEND: Array<{ label: string; mark: ReactNode }> = [
  { label: 'You', mark: <span className="block size-2.5 bg-bone" /> },
  { label: 'Foes', mark: <span className="block size-2.5 bg-ember" /> },
  { label: 'Traps', mark: <span className="block size-2.5 bg-torch" /> },
  { label: 'Lore', mark: <span className="block size-2.5 border border-bone" /> },
  {
    label: 'Exit',
    mark: (
      <span className="flex size-2.5 flex-col justify-center gap-[2px]">
        <span className="block h-[2px] w-full bg-torch" />
        <span className="block h-[2px] w-2/3 bg-torch" />
      </span>
    ),
  },
]

function paramsEqual(a: DungeonParams, b: DungeonParams) {
  return (
    a.size === b.size &&
    a.enemyDensity === b.enemyDensity &&
    a.trapFrequency === b.trapFrequency &&
    a.loreDepth === b.loreDepth
  )
}

function randomSeed() {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    return crypto.getRandomValues(new Uint32Array(1))[0] >>> 0
  }
  return (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0
}

export function ParameterSandbox() {
  const [params, setParams] = useState<DungeonParams>(DEFAULT_PARAMS)
  const [seed, setSeed] = useState(INITIAL_SEED)

  const dungeon = useMemo(() => generateDungeon(params, seed), [params, seed])
  const activePreset = PRESETS.find((preset) => paramsEqual(preset.params, params))?.name ?? null
  const isDefault = paramsEqual(params, DEFAULT_PARAMS)

  const updateParam = (key: keyof DungeonParams, value: number) => {
    setParams((previous) => ({ ...previous, [key]: value }))
  }

  const forgeSeed = () => {
    setSeed((previous) => {
      const next = randomSeed()
      return next === previous ? (next + 1) >>> 0 : next
    })
  }

  const metrics = [
    { label: 'Rooms', value: dungeon.counts.rooms },
    { label: 'Enemies', value: dungeon.counts.enemies },
    { label: 'Traps', value: dungeon.counts.traps },
    { label: 'Lore', value: dungeon.counts.lore },
  ]

  return (
    <section
      id="sandbox"
      aria-labelledby="sandbox-title"
      className="relative scroll-mt-20 border-b border-border/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="sandbox-title"
            eyebrow="Interactive Parameter Sandbox"
            title={
              <>
                Configure the descent <span className="text-primary">before it exists.</span>
              </>
            }
            description="A working mockup of the pre-run rule screen. Drag the four parameters and watch the preview floor respond in real time."
          />
          <span className="inline-flex w-fit shrink-0 items-center gap-2 border border-primary/30 bg-secondary/60 px-3 py-2 font-pixel text-[10px] font-bold uppercase tracking-[0.14em] text-primary">
            <span aria-hidden="true" className="size-1.5 animate-pulse-soft bg-accent" />
            Live mockup
          </span>
        </div>

        <div className="relative mt-10 border border-border bg-card">
          <CornerBrackets />
          <div className="flex items-center justify-between gap-4 border-b border-border bg-secondary/50 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <span aria-hidden="true" className="flex shrink-0 gap-1">
                <span className="size-2 bg-ember" />
                <span className="size-2 bg-primary" />
                <span className="size-2 bg-border" />
              </span>
              <p className="truncate font-pixel text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Dungeon rules <span className="hidden text-border sm:inline">/ Run config</span>
              </p>
            </div>
            <p className="shrink-0 font-pixel text-[10px] uppercase tracking-[0.12em] text-primary">
              Seed {dungeon.seedLabel}
            </p>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)]">
            <div className="flex flex-col border-b border-border p-5 sm:p-7 lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between gap-3">
                <p className="font-pixel text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  Rule presets
                </p>
                <button
                  type="button"
                  onClick={() => setParams(DEFAULT_PARAMS)}
                  disabled={isDefault}
                  title="Reset rules to defaults"
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:text-muted-foreground"
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  Reset
                </button>
              </div>

              <div role="group" aria-label="Rule presets" className="mt-3 flex flex-wrap gap-2">
                {PRESETS.map((preset) => {
                  const active = activePreset === preset.name
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setParams(preset.params)}
                      className={cn(
                        'inline-flex min-h-9 items-center gap-2 border px-3 py-2 font-pixel text-[10px] uppercase tracking-[0.06em] outline-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                        active
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-secondary/60 text-muted-foreground hover:border-primary/50 hover:text-foreground',
                      )}
                    >
                      {active ? <span aria-hidden="true" className="size-1.5 bg-primary-foreground" /> : null}
                      {preset.name}
                    </button>
                  )
                })}
              </div>

              <div className="mt-6">
                {PARAMS.map((parameter, index) => {
                  const value = params[parameter.key]
                  return (
                    <div
                      key={parameter.key}
                      className={cn(
                        'py-4',
                        index === 0 && 'pt-0',
                        index === PARAMS.length - 1 && 'pb-0',
                        index > 0 && 'border-t border-border/70',
                      )}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <label htmlFor={parameter.id} className="text-[15px] font-medium text-foreground">
                          {parameter.label}
                        </label>
                        <output
                          htmlFor={parameter.id}
                          className="font-pixel text-xs tabular-nums text-primary"
                          aria-label={`${parameter.label} value`}
                        >
                          {String(value).padStart(2, '0')}
                          <span className="text-muted-foreground/70"> /100</span>
                        </output>
                      </div>
                      <p id={`${parameter.id}-hint`} className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {parameter.description}
                      </p>
                      <div className="mt-3">
                        <input
                          id={parameter.id}
                          type="range"
                          min={0}
                          max={100}
                          step={1}
                          value={value}
                          onChange={(event) => updateParam(parameter.key, Number(event.target.value))}
                          aria-describedby={`${parameter.id}-hint ${parameter.id}-scale`}
                          aria-valuetext={`${value} out of 100`}
                          className="range-slider"
                          style={{ '--range-progress': `${value}%` } as CSSProperties}
                        />
                        <div aria-hidden="true" className="mt-1 flex items-center gap-0.5">
                          {Array.from({ length: 21 }, (_, tick) => (
                            <span
                              key={tick}
                              className={cn(
                                'h-1 flex-1',
                                value > 0 && tick * 5 <= value ? 'bg-primary/75' : 'bg-border',
                              )}
                            />
                          ))}
                        </div>
                        <div
                          id={`${parameter.id}-scale`}
                          className="mt-2 flex items-center justify-between gap-4 font-pixel text-[10px] uppercase tracking-[0.1em] text-muted-foreground/80"
                        >
                          <span>{parameter.low}</span>
                          <span>{parameter.high}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col gap-5 p-4 sm:p-6 lg:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-pixel text-[10px] font-bold uppercase tracking-[0.16em] text-foreground">
                  Live floor preview
                </p>
                <p className="font-pixel text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {dungeon.cols} × {dungeon.rows} grid
                </p>
              </div>

              <div className="relative border border-border/80 bg-obsidian p-1.5 sm:p-2">
                <div className="scanlines relative overflow-hidden border border-border/60 bg-obsidian">
                  <DungeonCanvas dungeon={dungeon} />
                </div>
                <CornerBrackets className="text-primary/40" />
              </div>

              <ul aria-label="Preview legend" className="flex flex-wrap items-center gap-x-4 gap-y-2">
                {LEGEND.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-2 font-pixel text-[10px] uppercase tracking-[0.1em] text-muted-foreground"
                  >
                    <span aria-hidden="true" className="inline-flex size-2.5 items-center justify-center">
                      {item.mark}
                    </span>
                    {item.label}
                  </li>
                ))}
              </ul>

              <dl className="grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
                {metrics.map((metric) => (
                  <div key={metric.label} className="bg-background/70 px-3.5 py-3">
                    <dt className="font-pixel text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {metric.label}
                    </dt>
                    <dd className="mt-1.5 font-pixel text-2xl font-bold leading-none text-foreground">
                      {String(metric.value).padStart(2, '0')}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={forgeSeed}
                  className="group inline-flex min-h-12 items-center justify-center gap-2.5 border-2 border-primary bg-primary px-5 py-3 font-pixel text-[11px] font-bold uppercase tracking-[0.08em] text-primary-foreground shadow-[4px_4px_0_0_var(--ember)] outline-none transition-all hover:bg-torch-bright active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_0_var(--ember)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <Shuffle
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:rotate-12"
                  />
                  Forge new seed
                </button>
                <p className="max-w-[17rem] text-sm leading-snug text-muted-foreground">
                  Same rules, new seed. The floor is rebuilt from scratch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
