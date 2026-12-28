import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { CornerBrackets } from '@/components/corner-brackets'
import { GithubCta } from '@/components/github-cta'
import { GithubMark, PixelMark } from '@/components/icons'
import { siteConfig } from '@/lib/site'

const activeLinkClass =
  'inline-flex items-center gap-2 text-sm text-foreground outline-none transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary'
const pendingLinkClass =
  'inline-flex cursor-not-allowed items-center gap-2 text-sm text-muted-foreground/80 outline-none'

export function SiteFooter() {
  return (
    <footer id="creator" className="relative overflow-hidden border-t border-border/70">
      <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative border border-border bg-card p-6 sm:p-9 lg:p-10">
          <CornerBrackets className="text-primary/40" />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div>
              <p className="flex items-center gap-2.5 font-pixel text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-primary">
                <span aria-hidden="true" className="inline-block size-2 shrink-0 bg-accent" />
                Creator &amp; links
              </p>
              <p className="mt-5 text-balance text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                Built by <span className="text-primary">{siteConfig.creator}</span>.
              </p>
              <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground">
                Devoid is a top-down pixel-art roguelike built around configurable dungeon generation
                and the lore buried beneath it.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                {siteConfig.githubUrl ? (
                  <a
                    href={siteConfig.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={activeLinkClass}
                  >
                    <GithubMark className="size-4 text-primary" />
                    GitHub Repository
                    <ArrowUpRight aria-hidden="true" className="size-3.5 text-muted-foreground" />
                  </a>
                ) : (
                  <span
                    role="link"
                    aria-disabled="true"
                    title="Repository link not configured yet"
                    className={pendingLinkClass}
                  >
                    <GithubMark className="size-4 text-primary/70" />
                    {'[GitHub Repository Link]'}
                  </span>
                )}

                <span aria-hidden="true" className="hidden text-border sm:inline">
                  |
                </span>

                {siteConfig.contactEmail ? (
                  <a href={`mailto:${siteConfig.contactEmail}`} className={activeLinkClass}>
                    <Mail aria-hidden="true" className="size-4 text-primary" />
                    Contact Email
                  </a>
                ) : (
                  <span
                    role="link"
                    aria-disabled="true"
                    title="Contact email not configured yet"
                    className={pendingLinkClass}
                  >
                    <Mail aria-hidden="true" className="size-4 text-primary/70" />
                    {'[Contact Email]'}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col items-start gap-5 lg:items-end">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center border border-primary/40 bg-background">
                  <PixelMark className="h-5 w-4 text-primary" />
                </span>
                <span className="font-pixel text-2xl font-bold tracking-[-0.02em] text-foreground">
                  DEVOID
                </span>
              </div>
              <GithubCta size="md" />
              <a
                href="#top"
                className="group inline-flex items-center gap-2 text-sm text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Back to top
                <ArrowUp
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Devoid. {siteConfig.tagline}
          </p>
          <p className="font-pixel text-[10px] uppercase tracking-[0.1em] text-muted-foreground/80">
            C# generator · Pixel-art roguelike
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="text-outline-gold mx-auto w-full max-w-6xl whitespace-nowrap px-5 text-center font-pixel text-[clamp(3.25rem,16.5vw,14rem)] font-bold leading-[0.72] tracking-[-0.05em] sm:px-8">
          DEVOID
        </p>
      </div>
    </footer>
  )
}
