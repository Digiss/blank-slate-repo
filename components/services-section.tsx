import { Scissors, Sparkles, Music, Captions, Palette, Rocket } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const services = [
  {
    icon: Scissors,
    title: 'Retention editing',
    description: 'Fast-paced cuts that keep the viewer glued until the end.',
  },
  {
    icon: Sparkles,
    title: 'Motion & effects',
    description: 'Animations, memes, and effects that give each video personality.',
  },
  {
    icon: Music,
    title: 'Sound design',
    description: 'Music, sound effects, and mixing for a more immersive experience.',
  },
  {
    icon: Palette,
    title: 'Color grading',
    description: 'Color correction and treatment with a cinematic feel.',
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="border-t border-white/10 py-24 md:py-32">
      <Reveal className="mx-auto max-w-7xl px-6 lg:px-20">
        <p className="mb-6 text-center font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
          Services
        </p>

        <h2 className="mx-auto mb-20 max-w-5xl text-center font-display text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl lg:text-6xl">
          A complete editing package, designed from the first cut to the last second of your project.
        </h2>

        <div className="flex flex-wrap justify-center gap-8 lg:gap-10">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex w-[220px] flex-col items-center text-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <service.icon className="h-6 w-6" />
              </span>

              <h3 className="mt-5 font-display text-xl font-medium text-foreground">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
