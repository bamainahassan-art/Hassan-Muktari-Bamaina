import { CAREER_EXPERIENCE } from '../data/portfolioData';

export function CareerSection() {
  return (
    <section id="career" className="border-b border-[#101D36]/10 bg-[#F8F9FB] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#8A6310]">
              Professional Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#101D36] text-balance sm:text-4xl">
              Contributing through{' '}
              <em className="font-medium italic text-[#182A4C]">
                technology &amp; service.
              </em>
            </h2>
          </div>

          {/* Right Column: Single-Elevation Editorial Card */}
          <div className="lg:col-span-7">
            <article className="rounded-xl border border-[#101D36]/12 bg-white p-8 sm:p-10">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#101D36]/10 pb-5">
                <span className="text-xs font-semibold tracking-[0.1em] text-[#8A6310]">
                  {CAREER_EXPERIENCE.unit}
                </span>
                <span className="text-xs font-medium tabular-nums text-[#475569]">
                  {CAREER_EXPERIENCE.period}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-2xl font-semibold text-[#101D36] sm:text-3xl">
                {CAREER_EXPERIENCE.role}
              </h3>

              <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm font-medium text-[#334155]">
                <span>{CAREER_EXPERIENCE.institution}</span>
                <span aria-hidden="true" className="text-[#C99A2E]">
                  ·
                </span>
                <span className="text-[#475569]">{CAREER_EXPERIENCE.location}</span>
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#334155]">
                {CAREER_EXPERIENCE.description}
              </p>

              <ul className="mt-7 space-y-3 border-t border-[#101D36]/10 pt-6">
                {CAREER_EXPERIENCE.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-[#475569]"
                  >
                    <span className="font-serif text-xs font-semibold tabular-nums text-[#8A6310]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
