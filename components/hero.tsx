import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { CornerBrackets } from '@/components/corner-brackets'
import { GithubCta } from '@/components/github-cta'
import { PixelMark } from '@/components/icons'

const runParameters = ['Dungeon Size', 'Enemy Density', 'Trap Frequency', 'Lore Depth']

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border/70">
      <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_82%)]"
      />

      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-10">
          <div className="relative z-10">
            <p className="flex items-center gap-2.5 font-pixel text-[10px] uppercase leading-none tracking-[0.18em] text-primary">
              <span
                aria-hidden="true"
                className="inline-block size-2 shrink-0 animate-pulse-soft bg-accent shadow-[0_0_12px_var(--ember)]"
              />
              Top-down pixel-art roguelike
            </p>

            <h1 className="mt-7">
              <span className="wordmark-shadow block font-pixel text-[clamp(3.3rem,9.6vw,6.2rem)] font-bold leading-[0.9] tracking-[-0.04em] text-foreground">
                DEVOID
              </span>
              <span className="mt-6 block text-balance text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:text-4xl lg:text-[2.75rem]">
                <span className="block">Customize the Descent.</span>
                <span className="block text-primary">Survive the Depths.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              A top-down pixel-art roguelike with deep narrative lore where players configure dungeon
              generation parameters before every run.
            </p>

            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <GithubCta size="md" />
              <a
                href="#sandbox"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 border border-border bg-card/40 px-5 py-3.5 font-pixel text-[11px] font-bold uppercase tracking-[0.08em] text-foreground outline-none transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Try the sandbox
                <ArrowDown
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-xl pb-4 sm:pb-5 lg:max-w-none">
            <div className="relative border border-border bg-card p-2 shadow-[10px_10px_0_0_rgba(0,0,0,0.5)] sm:p-2.5">
              <CornerBrackets />
              <div className="scanlines scanlines-soft relative aspect-[4/3] overflow-hidden border border-border/80 bg-obsidian">
                <Image
                  src="/images/devoid-key-art.webp"
                  alt="Pixel-art key art of a lone hooded adventurer carrying a lantern down torchlit stairs into ancient obsidian ruins."
                  fill
                  priority
                  sizes="(min-width: 1024px) 540px, (min-width: 640px) 640px, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="torch-overlay animate-torch-flicker pointer-events-none absolute inset-0"
                />
                <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 border border-primary/30 bg-background/85 px-2.5 py-1.5 font-pixel text-[9px] uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                  <span aria-hidden="true" className="size-1.5 bg-accent" />
                  Key art
                </span>
              </div>
            </div>

            <figcaption className="absolute -bottom-1 left-4 hidden items-center gap-3 border border-primary/30 bg-card px-3.5 py-3 shadow-[5px_5px_0_0_var(--obsidian)] sm:flex">
              <span className="grid size-8 place-items-center border border-primary/30 bg-background">
                <PixelMark className="h-4 w-3.5 text-primary" />
              </span>
              <span>
                <span className="block font-pixel text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                  Before every run
                </span>
                <span className="mt-1.5 block font-pixel text-[10px] uppercase tracking-[0.06em] text-foreground">
                  Configure → Descend → Survive
                </span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="border-t border-border/70 bg-card/35">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-4 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-6">
          <p className="shrink-0 font-pixel text-[10px] uppercase tracking-[0.16em] text-primary">
            Configure before every run
          </p>
          <ul className="flex flex-wrap items-center gap-x-2 gap-y-1.5 font-pixel text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
            {runParameters.map((parameter, index) => (
              <li key={parameter} className="flex items-center gap-2">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-primary/50">
                    /
                  </span>
                ) : null}
                {parameter}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
