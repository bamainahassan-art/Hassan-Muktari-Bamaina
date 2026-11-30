import { useState, useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import {
  EXPERTISE_ITEMS,
  type ExpertiseCategory,
  type ExpertiseItem,
} from '../data/portfolioData';

const CATEGORIES: ExpertiseCategory[] = [
  'All',
  'Infrastructure',
  'Software & Data',
  'Strategy',
];

export function ExpertiseSection() {
  const [activeCategory, setActiveCategory] = useState<ExpertiseCategory>('All');
  const [selectedItem, setSelectedItem] = useState<ExpertiseItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? EXPERTISE_ITEMS
      : EXPERTISE_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="expertise" className="bg-[#101D36] py-20 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header Row + Interactive Filter Tabs */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#E2B74B]">
              Areas of Interest &amp; Expertise
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-white text-balance sm:text-4xl">
              Technology with{' '}
              <em className="font-medium italic text-[#E2B74B]">
                practical purpose.
              </em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              The following areas represent the professional capabilities and responsibilities identified for this portfolio. They can be refined to match specific duties and experience.
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter areas of expertise"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/15 bg-[#0A1324] p-1 self-start lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B74B] ${
                    isActive
                      ? 'bg-[#C99A2E] text-[#0A1324] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item) => (
            <button
              key={item.number}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group flex flex-col justify-between rounded-xl border border-white/12 bg-[#142340] p-6 text-left hover:border-[#E2B74B]/60 hover:bg-[#182A4C] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B74B]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif text-sm font-semibold tabular-nums text-[#E2B74B]">
                    {item.number}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 group-hover:text-[#E2B74B] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-3 text-xs text-slate-400">
                <span>{item.category}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Capability Detail Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="expertise-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050A14]/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-white/15 bg-[#101D36] p-6 text-white shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
              <div>
                <p className="text-xs font-medium text-[#E2B74B] tabular-nums">
                  {selectedItem.number} · {selectedItem.category}
                </p>
                <h3
                  id="expertise-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-white"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close capability details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-base leading-relaxed text-slate-200">
              {selectedItem.summary}
            </p>

            <div className="mt-6 space-y-3 border-t border-white/12 pt-5">
              <p className="text-xs font-semibold tracking-wider text-slate-400">
                Operational Scope
              </p>
              <ul className="space-y-2.5">
                {selectedItem.focusPoints.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-baseline gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="font-serif text-xs font-semibold tabular-nums text-[#E2B74B]">
                      0{index + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-white/12 pt-5">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="min-h-[40px] rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setSelectedItem(null)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#C99A2E] px-4 py-2 text-xs font-semibold text-[#0A1324] hover:bg-[#D9AB3E] transition-colors"
              >
                <span>Discuss this area</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
