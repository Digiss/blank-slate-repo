import { SiteHeader } from '@/components/site-header'
import { HeroSection } from '@/components/hero-section'
import { VideoShowcase } from '@/components/video-showcase'
import { ClientsSection } from '@/components/clients-section'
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
            <div className="mt-[-230px] flex flex-col items-center gap-3 sm:flex-row">
              <a
                href="https://x.com/Digisssseditor"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  inline-flex items-center justify-center gap-2
                  rounded-[30px]
                  border border-white/20
                  bg-white/5
                  px-15 py-3
                  font-['Montserrat'] text-[1.625rem] font-semibold
                  text-white
                  backdrop-blur-xl
                  shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),0_8px_32px_rgba(0,0,0,0.18)]
                  transition-all duration-300
                  hover:bg-white/10
                  hover:border-white/30
                  hover:scale-[1.03]
                  active:scale-[0.98]
                "
              >
                DM me on <span className="text-[2.625rem] font-bold">𝕏</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <VideoShowcase />
      <ClientsSection />
      <SiteFooter />
    </main>
  )
}
