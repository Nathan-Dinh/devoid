'use client'

import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { GithubCta } from '@/components/github-cta'
import { PixelMark } from '@/components/icons'
import { navLinks } from '@/lib/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#top"
          className="group inline-flex items-center gap-3 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          aria-label="Devoid — back to top"
        >
          <span className="relative grid size-9 place-items-center border border-primary/40 bg-card transition-colors group-hover:border-primary">
            <PixelMark className="h-4 w-3.5 text-primary transition-colors group-hover:text-torch-bright" />
            <span aria-hidden="true" className="absolute -bottom-1 -right-1 size-1.5 bg-accent" />
          </span>
          <span className="font-pixel text-base font-bold tracking-[-0.02em] text-foreground">
            DEVOID
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm text-muted-foreground outline-none transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-200 hover:text-foreground hover:after:w-full focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <GithubCta size="sm" />
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center border border-border bg-card text-foreground outline-none transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-border bg-card lg:hidden">
          <nav aria-label="Mobile primary" className="mx-auto w-full max-w-6xl px-5 py-4 sm:px-8">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.href} className="border-b border-border/60 last:border-b-0">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-3.5 font-pixel text-xs uppercase tracking-[0.12em] text-foreground outline-none transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {link.label}
                    <span aria-hidden="true" className="font-pixel text-[10px] text-primary/60">
                      +
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <GithubCta size="md" className="w-full [&>span]:w-full" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
