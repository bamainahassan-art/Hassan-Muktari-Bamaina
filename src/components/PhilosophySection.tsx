import { PHILOSOPHY } from '../data/portfolioData';

export function PhilosophySection() {
  return (
    <section className="border-b border-[#101D36]/10 bg-[#F8F9FB] py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <p className="text-xs font-semibold tracking-[0.12em] text-[#8A6310]">
          {PHILOSOPHY.eyebrow}
        </p>

        <blockquote className="mt-6 font-serif text-2xl font-medium leading-snug tracking-tight text-[#101D36] text-balance sm:text-4xl">
          {PHILOSOPHY.quote}
        </blockquote>

        <div className="mx-auto mt-8 h-px w-16 bg-[#C99A2E]" aria-hidden="true" />

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[#475569] sm:text-base">
          {PHILOSOPHY.note}
        </p>
      </div>
    </section>
  );
}
