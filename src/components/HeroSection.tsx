import { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { CORE_PILLARS, PROFILE } from '../data/portfolioData';

const PORTRAIT_SRC =
  '/assets/aistudio/00000PORTRAIT_00000_BURST20201120170021944_a4384101.jpg';

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="border-b border-[#101D36]/10 bg-[#F8F9FB]">
      <div className="mx-auto max-w-7xl px-6 pt-12 pb-16 lg:px-10 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-between lg:col-span-7 py-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] text-[#8A6310]">
                {PROFILE.eyebrow}
              </p>

              <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#101D36] text-balance sm:text-5xl lg:text-6xl">
                {PROFILE.firstName}{' '}
                <em className="font-serif font-medium italic text-[#182A4C]">
                  {PROFILE.lastName}
                </em>
              </h1>

              <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base font-medium text-[#334155]">
                <span>{PROFILE.role}</span>
                <span aria-hidden="true" className="text-[#C99A2E]">
                  ·
                </span>
                <span>{PROFILE.qualification}</span>
              </p>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
                {PROFILE.intro}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#about"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#C99A2E] px-6 py-3 text-sm font-semibold text-[#0A1324] hover:bg-[#D9AB3E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#101D36]"
                >
                  <span>Discover my story</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#101D36] hover:text-[#8A6310] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C99A2E] rounded-sm px-1"
                >
                  <span>Get in touch</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-[#101D36]/10 pt-6 text-sm text-[#475569]">
              <span className="h-px w-8 bg-[#C99A2E] shrink-0" aria-hidden="true" />
              <span>{PROFILE.note}</span>
            </div>
          </div>

          {/* Right Column: Matching-height Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-xl border border-[#101D36]/15 bg-[#101D36] text-[#F8F9FB] min-h-[440px] sm:min-h-[500px] lg:min-h-full">
              {!imageFailed ? (
                <>
                  <img
                    src={PORTRAIT_SRC}
                    alt={`Portrait of ${PROFILE.fullName}`}
                    onError={() => setImageFailed(true)}
                    className="absolute inset-0 h-full w-full object-cover object-[70%_18%]"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A1324]/90 via-[#0A1324]/25 to-transparent"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="relative flex flex-1 flex-col justify-between p-8 sm:p-10">
                  <div className="flex items-center justify-between border-b border-white/15 pb-4 text-xs text-slate-300">
                    <span className="font-medium tracking-wider text-[#E2B74B]">
                      Profile 01
                    </span>
                    <span className="tabular-nums text-slate-300">
                      Jigawa State, Nigeria
                    </span>
                  </div>

                  <div className="my-8 flex flex-col items-center justify-center py-6 text-center">
                    <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#E2B74B]/50 bg-[#182A4C]/60">
                      <span className="font-serif text-3xl font-semibold tracking-wider text-[#E2B74B]">
                        {PROFILE.monogram}
                      </span>
                    </div>
                    <p className="mt-5 font-serif text-xl font-medium text-white">
                      {PROFILE.fullName}
                    </p>
                    <p className="mt-1 text-sm text-slate-300">
                      {PROFILE.role} · {PROFILE.unit}
                    </p>
                  </div>

                  <div className="space-y-2.5 border-t border-white/15 pt-5 text-xs text-slate-300">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-slate-400">Affiliation</span>
                      <span className="text-right font-medium text-white">
                        {PROFILE.affiliation}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-slate-400">Education</span>
                      <span className="text-right font-medium text-white">
                        {PROFILE.degree}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom editorial caption */}
              <div className="relative z-10 flex items-center justify-between gap-4 border-t border-white/15 bg-[#0A1324]/75 px-6 py-4 backdrop-blur-sm">
                <div className="min-w-0">
                  <p className="truncate font-serif text-base font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="truncate text-xs font-medium text-[#E2B74B]">
                    {PROFILE.role} · {PROFILE.unit}
                  </p>
                </div>
                <span className="text-xs font-medium tracking-wider text-slate-300 tabular-nums shrink-0">
                  01
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Pillars Strip Below Split Hero */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-[#101D36]/12 border-y border-[#101D36]/12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {CORE_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="flex items-baseline gap-4 py-6 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <span className="font-serif text-lg font-semibold tabular-nums text-[#8A6310]">
                {pillar.number}
              </span>
              <div>
                <p className="text-sm text-[#475569]">{pillar.lead}</p>
                <p className="font-serif text-lg font-semibold text-[#101D36]">
                  {pillar.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
