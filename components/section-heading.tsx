import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  id?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, description, id, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <p className="flex items-center gap-2.5 font-pixel text-[10px] font-bold uppercase leading-none tracking-[0.2em] text-primary">
        <span
          aria-hidden="true"
          className="inline-block size-2 shrink-0 animate-pulse-soft bg-accent shadow-[0_0_12px_var(--ember)]"
        />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-4 text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.65rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}
