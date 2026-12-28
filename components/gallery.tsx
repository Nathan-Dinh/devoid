import { Image as ImageIcon, Play } from 'lucide-react'
import { CornerBrackets } from '@/components/corner-brackets'
import { SectionHeading } from '@/components/section-heading'
import { cn } from '@/lib/utils'

const SLOTS = [
  { id: '01', kind: 'Screenshot', icon: ImageIcon, span: 'md:col-span-6 md:row-span-2' },
  { id: '02', kind: 'Teaser', icon: Play, span: 'md:col-span-3' },
  { id: '03', kind: 'Screenshot', icon: ImageIcon, span: 'md:col-span-3' },
  { id: '04', kind: 'Teaser', icon: Play, span: 'md:col-span-3' },
  { id: '05', kind: 'Screenshot', icon: ImageIcon, span: 'md:col-span-3' },
] as const

export function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="relative scroll-mt-20 border-b border-border/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-title"
            eyebrow="Media Gallery"
            title={
              <>
                Frames reserved for <span className="text-primary">the descent.</span>
              </>
            }
            description="Placeholder slots for pixel-art screenshots and gameplay teasers. Each frame is ready for the real capture."
          />
          <span className="inline-flex w-fit shrink-0 items-center gap-2 border border-border bg-card px-3 py-2 font-pixel text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            <span aria-hidden="true" className="size-1.5 bg-primary" />
            Reserved slots
          </span>
        </div>

        <ul
          aria-label="Media placeholders"
          className="mt-10 grid grid-cols-1 gap-4 md:auto-rows-[210px] md:grid-cols-12 lg:auto-rows-[230px]"
        >
          {SLOTS.map((slot) => {
            const Icon = slot.icon
            return (
              <li
                key={slot.id}
                className={cn('group relative min-h-[220px] md:min-h-0', slot.span)}
              >
                <div className="relative flex h-full flex-col border border-border bg-card transition-colors duration-200 group-hover:border-primary/40">
                  <CornerBrackets className="text-primary/30 transition-colors group-hover:text-primary/65" />

                  <div className="blueprint-grid relative flex flex-1 items-center justify-center overflow-hidden bg-obsidian">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-4 right-2 select-none font-pixel text-[6.5rem] font-bold leading-none tracking-[-0.06em] text-bone/5 transition-colors group-hover:text-bone/10 sm:text-[7.5rem]"
                    >
                      {slot.id}
                    </span>

                    <div className="relative grid size-16 place-items-center border border-dashed border-primary/35 bg-background/70 text-primary/75 transition-colors group-hover:border-primary/70 group-hover:text-primary sm:size-[4.5rem]">
                      <Icon aria-hidden="true" className="size-6 sm:size-7" strokeWidth={1.5} />
                    </div>

                    <span className="absolute left-3 top-3 z-10 border border-border bg-background/85 px-2 py-1 font-pixel text-[10px] uppercase tracking-[0.1em] text-primary backdrop-blur-sm">
                      {slot.kind === 'Screenshot' ? 'Shot' : 'Teaser'} {slot.id}
                    </span>
                    <span className="absolute bottom-3 right-3 z-10 border border-border bg-background/85 px-2 py-1 font-pixel text-[10px] uppercase tracking-[0.1em] text-muted-foreground backdrop-blur-sm">
                      Placeholder
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3">
                    <h3 className="text-sm font-medium text-foreground">
                      {`${slot.kind} ${slot.id}`}
                    </h3>
                    <span className="font-pixel text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                      {slot.kind === 'Teaser' ? 'Video frame' : 'Still frame'}
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
