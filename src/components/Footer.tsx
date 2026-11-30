import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0A1324] py-10 text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <a
            href="#home"
            className="font-serif text-lg font-bold tracking-tight text-white hover:text-[#E2B74B] transition-colors"
          >
            {PROFILE.monogram}
          </a>
          <p className="text-sm text-slate-300">
            {PROFILE.fullName}{' '}
            <span aria-hidden="true" className="text-[#E2B74B]">
              ·
            </span>{' '}
            Personal Biography &amp; Portfolio
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
          <small className="text-xs">
            © {currentYear} {PROFILE.fullName}. All rights reserved.
          </small>
          <a
            href="#home"
            className="inline-flex min-h-[40px] items-center gap-1.5 font-medium text-slate-200 hover:text-[#E2B74B] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
