import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { VideoShowcase } from '@/components/video-showcase'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <HeroSection />

      <section
        id="orcamento"
        className="border-t border-white/10 bg-background px-6 py-16 lg:px-20"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
          <div className="flex flex-col items-center gap-8">
            <div className="mt-[-40px] flex flex-col items-center gap-3 sm:flex-row">
              <a
                href="#contato"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3 font-display text-xs font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:border-foreground hover:bg-white/10"
              >
                Request a quote
              </a>
            </div>
          </div>
        </div>
      </section>

      <VideoShowcase />
      <ServicesSection />
      <SiteFooter />
    </main>
  )
}
