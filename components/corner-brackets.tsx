import { cn } from '@/lib/utils'

export function CornerBrackets({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 z-10 text-primary/55', className)}
    >
      <span className="absolute -left-px -top-px size-2.5 border-l-2 border-t-2 border-current" />
      <span className="absolute -right-px -top-px size-2.5 border-r-2 border-t-2 border-current" />
      <span className="absolute -bottom-px -left-px size-2.5 border-b-2 border-l-2 border-current" />
      <span className="absolute -bottom-px -right-px size-2.5 border-b-2 border-r-2 border-current" />
    </span>
  )
}
