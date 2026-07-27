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
              Tell me about your project and let’s create videos your audience
              will love to watch. I’m available for a limited number of
              selected projects.
            </p>

            <div className="mb-20">
              <p className="mb-4 font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                Get in touch
              </p>
              <a
                href="mailto:contato@pixelcut.tv"
                className="group inline-flex items-center gap-4 font-display text-2xl font-medium text-foreground transition-colors hover:text-primary md:text-3xl lg:text-4xl"
              >
                contato@pixelcut.tv
                <span className="inline-block text-muted-foreground transition-transform group-hover:translate-x-2">
                  →
                </span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-12 md:grid-cols-4">
              {socialLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-sans text-base text-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                  <span className="inline-block text-muted-foreground transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-white/10">
        <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-10 md:flex-row md:items-center lg:px-20">
          <p className="font-sans text-sm text-muted-foreground">
            © {new Date().getFullYear()} PixelCut. All rights reserved.
          </p>
          <p className="font-sans text-sm text-muted-foreground">
            Crafted with care for content creators.
          </p>
        </Reveal>
      </footer>
    </>
  )
}
