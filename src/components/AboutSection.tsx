import { BIOGRAPHY_PARAGRAPHS, PROFILE } from '../data/portfolioData';

const PROFILE_FACTS = [
  { label: 'Role', value: PROFILE.role },
  { label: 'Academic Foundation', value: 'BSc, Software Engineering' },
  { label: 'Institution', value: PROFILE.affiliation },
  { label: 'Unit', value: PROFILE.unit },
  { label: 'Location', value: PROFILE.location },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F8F9FB] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Section Title & Quick Facts */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#8A6310]">
              A Little About Me
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-[#101D36] text-balance sm:text-4xl">
              Purpose, perspective{' '}
              <em className="font-medium italic text-[#182A4C]">and progress.</em>
            </h2>

            <dl className="mt-10 divide-y divide-[#101D36]/10 border-y border-[#101D36]/10">
              {PROFILE_FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                >
                  <dt className="text-xs font-medium text-[#64748B] shrink-0">
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#101D36] sm:text-right">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Narrative Prose */}
          <div className="lg:col-span-7">
            <div className="max-w-2xl space-y-6">
              <p className="font-serif text-xl leading-relaxed text-[#101D36] sm:text-2xl">
                {BIOGRAPHY_PARAGRAPHS.lead}
              </p>

              {BIOGRAPHY_PARAGRAPHS.body.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-[1.75] text-[#334155]"
                >
                  {paragraph}
                </p>
              ))}

              <p className="border-t border-[#101D36]/10 pt-6 text-sm leading-relaxed text-[#64748B]">
                {BIOGRAPHY_PARAGRAPHS.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
