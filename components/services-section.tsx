import { Scissors, Sparkles, Music, Captions, Palette, Rocket } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const services = [
  {
    icon: Scissors,
    title: 'Retention editing',
    description: 'Fast-paced cuts that keep the viewer glued until the end.',
  },
  {
    icon: Captions,
    title: 'Captions & subtitles',
    description: 'Styled and synced captions for maximum engagement.',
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
  {
    icon: Rocket,
    title: 'Thumbnails',
    description: 'High-CTR covers designed to boost video click-through rates.',
  },
]

export function ServicesSection() {
  return (
    <section id="servicos" className="border-t border-white/10 py-24 md:py-32">
      <Reveal className="mx-auto max-w-7xl px-6 lg:px-20">
        <p className="mb-8 font-display text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
          Services
        </p>
        <h2 className="mb-20 max-w-5xl font-display text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-foreground md:text-5xl lg:text-6xl">
          A complete editing package, designed from the first cut to the
          thumbnail to help your channel grow.
        </h2>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="max-w-sm font-sans text-lg leading-relaxed text-foreground">
              Every video goes through a careful process: I understand your
              format, your audience, and your goal — and only then do I start
              editing to turn raw footage into memorable content.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="border-t border-white/10 py-8 pr-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <service.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-medium text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
