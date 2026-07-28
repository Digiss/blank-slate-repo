import { Reveal } from '@/components/reveal'

const socialLinks = [
  { label: 'YouTube', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
]

export function SiteFooter() {
  return (
    <>
      <section id="contato" className="border-t border-white/10 py-24 md:py-32">
        <Reveal className="mx-auto max-w-7xl px-6 lg:px-20">
          <div className="max-w-4xl">
            <p className="mb-6 font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              Contact
            </p>
            <h2 className="mb-12 font-display text-5xl font-bold leading-[0.9] tracking-[-0.03em] text-foreground md:text-7xl lg:text-8xl">
              Let’s build
              <br />
              something together.
            </h2>
            <p className="mb-16 max-w-xl font-sans text-lg leading-relaxed text-muted-foreground md:text-xl">
             Tell me about your project, your goals, and lets see how we can achieve them.  
            </p>

           <div className="mb-20">
            <p className="mb-6 font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              Get in touch
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              {/* Book a Call */}
             <a
              href="https://calendly.com/digitalnaarea/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex items-center justify-center gap-3
                rounded-full
                border border-white/20
                bg-white
                px-8 py-4
                font-['Montserrat'] text-lg font-semibold
                text-[#0A0000]
                shadow-[0_8px_32px_rgba(0,0,0,0.18)]
                transition-all duration-300
                hover:scale-[1.03]
                hover:bg-[#f8f8f8]
                active:scale-[0.98]
              "
            >
              <img
                src="/assets/icons8-google-meet.svg"
                alt="Google Meet"
                className="h-6 w-6"
              />
              Book a Call
            </a>

            <a
              href="mailto:gustavo7234.mf@gmail.com"
              className="
                group inline-flex items-center justify-center gap-3
                rounded-full
                border border-white/20
                bg-white
                px-8 py-4
                font-['Montserrat'] text-lg font-semibold
                text-[#0A0000]
                shadow-[0_8px_32px_rgba(0_8px_32px_rgba(0,0,0,0.18))]
                transition-all duration-300
                hover:scale-[1.03]
                hover:bg-[#f8f8f8]
                active:scale-[0.98]
              "
            >
              <img
                src="/assets/email.svg"
                alt="Email"
                className="h-6 w-6"
              />
              Send an Email
            </a>
            </div>
          </div>

          <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
            <div className="flex flex-col items-center gap-8">
              <div className="mt-[-143px] ml-[300px] flex flex-col items-center gap-3 sm:flex-row">
                <a
                  href="https://x.com/Digisssseditor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center justify-center gap-2
                    rounded-full
                    border border-white/20
                    bg-white/5
                    px-10 py-4
                    font-['Montserrat'] text-2xl font-semibold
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
                  DM me on <span className="text-2xl font-bold">𝕏</span>
                </a>
              </div>
            </div>
          </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
