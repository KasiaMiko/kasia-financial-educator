import { Link } from '@tanstack/react-router'
import { ArrowRight, Check } from 'lucide-react'

import { ContactButton } from '@/components/ContactButton'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { Button } from '@/components/ui/button'
import { dictionaries, paths, useLang } from '@/i18n'

const linkClass =
  'inline-flex items-center gap-2 font-bold text-morski underline-offset-4 hover:underline'

const h2Class =
  'font-display text-3xl leading-[1.15] font-bold tracking-[-0.02em] sm:text-[32px]'

// Stickers tilt slightly, alternating left and right.
const stickerTilt = ['-rotate-2', 'rotate-2']

export function HomePage() {
  const lang = useLang()
  const t = dictionaries[lang].home

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* 1. Promise */}
        <section className="mx-auto max-w-content px-6 pt-16 pb-24 sm:pt-24 sm:pb-28">
          <p className="mb-6 etykieta text-morski">{t.eyebrow}</p>
          <h1 className="max-w-4xl font-display text-5xl leading-[0.95] font-extrabold tracking-[-0.03em] sm:text-6xl lg:text-[76px]">
            {t.title}
          </h1>
          <p className="mt-8 max-w-reading text-lg leading-relaxed">
            {t.intro}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ContactButton label={t.invite} />
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full px-7 text-base"
            >
              <a href="#narzedzia">{t.toolsButton}</a>
            </Button>
          </div>
        </section>

        {/* 2. Who it's for */}
        <section className="border-t border-poszetka">
          <div className="mx-auto grid max-w-content gap-10 px-6 py-20 md:grid-cols-[1fr_2fr]">
            <h2 className={h2Class}>{t.audienceTitle}</h2>
            <div className="space-y-6 text-lg leading-relaxed">
              <p>{t.audienceIntro}</p>
              <ul className="space-y-3">
                {t.audience.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check
                      className="mt-1.5 size-5 shrink-0 text-morski"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="border-l-4 border-morela pl-4">
                <strong className="font-bold text-granat">
                  {t.organizersLead}
                </strong>{' '}
                {t.organizersText}
              </p>
            </div>
          </div>
        </section>

        {/* 3. Benefits */}
        <section className="border-t border-poszetka">
          <div className="mx-auto max-w-content px-6 py-20">
            <h2 className={h2Class}>{t.benefitsTitle}</h2>
            <div className="mt-12 grid gap-px border border-poszetka bg-poszetka md:grid-cols-3">
              {t.benefits.map((benefit, i) => (
                <div key={benefit.title} className="bg-bialy p-6 sm:p-8">
                  <span className="text-xl font-extrabold text-morski">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-2xl leading-[1.2] font-bold">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 leading-relaxed">{benefit.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. About me, in short */}
        <section className="border-t border-poszetka">
          <div className="mx-auto grid max-w-content gap-10 px-6 py-20 md:grid-cols-[1fr_2fr]">
            <h2 className={h2Class}>{t.aboutTitle}</h2>
            <div className="space-y-6 text-lg leading-relaxed">
              <p>{t.aboutText}</p>
              <ul className="list-disc space-y-1 pl-5 marker:text-morski">
                {t.aboutFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <Link to={paths[lang].about} className={linkClass}>
                {t.readMoreAboutMe}{' '}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Free tools (not built yet: "coming soon" cards, no links) */}
        <section
          id="narzedzia"
          className="scroll-mt-6 border-t border-poszetka"
        >
          <div className="mx-auto max-w-content px-6 py-20">
            <h2 className={h2Class}>{t.toolsTitle}</h2>
            <p className="mt-4 max-w-reading text-lg leading-relaxed">
              {t.toolsIntro}
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {t.tools.map((tool, i) => (
                <article
                  key={tool.title}
                  className="flex flex-col gap-3 border border-poszetka bg-bialy p-6"
                >
                  <span
                    className={`naklejka self-start bg-poszetka ${stickerTilt[i % 2]}`}
                  >
                    {t.toolsSoon}
                  </span>
                  <h3 className="mt-2 text-xl leading-[1.2] font-bold">
                    {tool.title}
                  </h3>
                  <p className="leading-relaxed">{tool.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm text-tekst-pomocniczy">
              {t.toolsDisclaimer}
            </p>
          </div>
        </section>

        {/* 6. Testimonials: hidden until the list in src/i18n has entries */}
        {t.testimonials.length > 0 && (
          <section className="border-t border-poszetka">
            <div className="mx-auto max-w-content px-6 py-20">
              <h2 className={h2Class}>{t.testimonialsTitle}</h2>
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {t.testimonials.map((item) => (
                  <figure
                    key={item.quote}
                    className="border border-poszetka bg-bialy p-6 sm:p-8"
                  >
                    <blockquote className="text-lg leading-relaxed">
                      „{item.quote}”
                    </blockquote>
                    <figcaption className="mt-4 text-sm">
                      <strong className="font-bold text-granat">
                        {item.name}
                      </strong>
                      <span className="text-tekst-pomocniczy">
                        {' '}
                        · {item.context}
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 7. Invitation: cream card on navy pinstripe */}
        <section className="prazek">
          <div className="mx-auto max-w-content px-6 py-20 sm:py-24">
            <div className="mx-auto max-w-3xl bg-krem px-6 py-12 sm:px-12">
              <h2 className="text-center font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] sm:text-5xl">
                {t.ctaTitle}
              </h2>
              <p className="mx-auto mt-5 max-w-reading text-center text-lg">
                {t.ctaText}
              </p>
              <div className="mx-auto mt-8 max-w-reading">
                <h3 className="etykieta text-morski">{t.ctaTopicsLabel}</h3>
                <ul className="mt-3 list-disc space-y-1 pl-5 font-semibold text-granat marker:text-morski">
                  {t.ctaTopics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
                <p className="mt-6">
                  <strong className="font-bold text-granat">
                    {t.ctaCustomLead}
                  </strong>{' '}
                  {t.ctaCustomText}
                </p>
              </div>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
                <ContactButton label={t.invite} />
                <Link to={paths[lang].talks} className={linkClass}>
                  {t.seeTopics} <ArrowRight className="size-4" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
