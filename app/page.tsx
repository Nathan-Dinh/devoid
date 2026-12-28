import { DevLog } from '@/components/dev-log'
import { Gallery } from '@/components/gallery'
import { Hero } from '@/components/hero'
import { Pillars } from '@/components/pillars'
import { ParameterSandbox } from '@/components/sandbox/parameter-sandbox'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-primary focus:bg-background focus:px-4 focus:py-2.5 focus:font-pixel focus:text-[11px] focus:uppercase focus:tracking-[0.08em] focus:text-primary"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ParameterSandbox />
        <Pillars />
        <DevLog />
        <Gallery />
      </main>
      <SiteFooter />
    </>
  )
}
