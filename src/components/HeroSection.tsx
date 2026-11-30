import { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, ArrowRight, ImagePlus, RotateCcw } from 'lucide-react';
import { CORE_PILLARS, PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [portraitUrl, setPortraitUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      if (portraitUrl) {
        URL.revokeObjectURL(portraitUrl);
      }
    };
  }, [portraitUrl]);

  const handlePortraitChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (portraitUrl) {
      URL.revokeObjectURL(portraitUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setPortraitUrl(nextUrl);
  };

  const handleResetPortrait = () => {
    if (portraitUrl) {
      URL.revokeObjectURL(portraitUrl);
    }
    setPortraitUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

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

          {/* Right Column: Matching-height Editorial Portrait & Dossier Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-[#101D36]/15 bg-[#101D36] text-[#F8F9FB] min-h-[400px] lg:min-h-full">
              {portraitUrl ? (
                <>
                  <img
                    src={portraitUrl}
                    alt={`Portrait of ${PROFILE.fullName}`}
                    className="absolute inset-0 h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0A1324]/90 via-[#0A1324]/25 to-transparent"
                    aria-hidden="true"
                  />
                </>
              ) : (
                <div className="relative flex flex-1 flex-col justify-between p-8 sm:p-10">
                  {/* Top dossier bar */}
                  <div className="flex items-center justify-between border-b border-white/15 pb-4 text-xs text-slate-300">
                    <span className="font-medium tracking-wider text-[#E2B74B]">
                      Profile 01
                    </span>
                    <span className="tabular-nums text-slate-300">
                      Jigawa State, Nigeria
                    </span>
                  </div>

                  {/* Center architectural monogram */}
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

                  {/* Structured Credential Summary */}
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

              {/* Bottom caption + interactive portrait preview control */}
              <div
                className={`relative z-10 flex items-center justify-between gap-4 px-6 py-4 border-t ${
                  portraitUrl
                    ? 'border-white/20 bg-[#0A1324]/75 backdrop-blur-sm'
                    : 'border-white/10 bg-[#0A1324]/60'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {PROFILE.fullName}
                  </p>
                  <p className="truncate text-xs text-[#E2B74B]">
                    {PROFILE.role}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePortraitChange}
                    className="sr-only"
                    id="portrait-upload"
                  />
                  <label
                    htmlFor="portrait-upload"
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{portraitUrl ? 'Change photo' : 'Preview photo'}</span>
                  </label>
                  {portraitUrl && (
                    <button
                      type="button"
                      onClick={handleResetPortrait}
                      aria-label="Reset portrait preview"
                      className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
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
