import { EDUCATION_TIMELINE } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section id="education" className="bg-[#101D36] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Section Heading */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#E2B74B]">
              The Learning Journey
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-4xl">
              Education &amp;{' '}
              <em className="font-medium italic text-[#E2B74B]">development.</em>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              A structured academic path culminating in Software Engineering, building the analytical foundation for technology-enabled public service.
            </p>
          </div>

          {/* Right Column: Clean Hairline-Divided Timeline */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-white/12 border-y border-white/12">
              {EDUCATION_TIMELINE.map((item) => (
                <li
                  key={item.step}
                  className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="flex items-baseline gap-2.5 text-xs font-medium tracking-wider text-[#E2B74B] sm:col-span-4">
                    <span className="font-serif text-base font-semibold tabular-nums">
                      {item.step}
                    </span>
                    <span aria-hidden="true" className="text-white/30">
                      /
                    </span>
                    <span>{item.stage}</span>
                  </div>

                  <div className="sm:col-span-8">
                    <h3 className="font-serif text-xl font-semibold text-white">
                      {item.institution}
                    </h3>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-300">
                      <span>{item.credential}</span>
                      {item.date && (
                        <>
                          <span aria-hidden="true" className="text-[#E2B74B]">
                            ·
                          </span>
                          <span className="font-medium text-[#E2B74B] tabular-nums">
                            {item.date}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
