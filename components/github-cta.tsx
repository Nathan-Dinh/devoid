import { GithubMark } from '@/components/icons'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

interface GithubCtaProps {
  size?: 'sm' | 'md'
  className?: string
  label?: string
}

const sizeStyles = {
  sm: {
    inner: 'gap-2 px-3.5 py-2.5 text-[10px]',
    icon: 'size-3.5',
  },
  md: {
    inner: 'gap-2.5 px-5 py-3.5 text-[11px]',
    icon: 'size-4',
  },
} as const

export function GithubCta({ size = 'md', className, label = 'View Source Code on GitHub' }: GithubCtaProps) {
  const styles = sizeStyles[size]
  const inner = (
    <span
      className={cn(
        'pixel-corners inline-flex items-center justify-center whitespace-nowrap bg-primary font-pixel font-bold uppercase tracking-[0.08em] text-primary-foreground transition-colors duration-150 group-hover:bg-torch-bright group-focus-visible:bg-torch-bright',
        styles.inner,
      )}
    >
      <GithubMark className={cn('shrink-0', styles.icon)} />
      <span>{label}</span>
    </span>
  )

  if (!siteConfig.githubUrl) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Repository link not configured yet"
        className={cn('inline-flex cursor-not-allowed align-middle', className)}
      >
        {inner}
      </span>
    )
  }

  return (
    <a
      href={siteConfig.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group inline-flex align-middle outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary',
        className,
      )}
    >
      {inner}
    </a>
  )
}
