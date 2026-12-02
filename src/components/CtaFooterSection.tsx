import React from 'react';
import { REGIONAL_OFFICES } from '../data/energyData';
import { DerrickMark } from './Icons';

interface CtaFooterSectionProps {
  onOpenInquiry: (city?: string) => void;
}

export function CtaFooterSection({ onOpenInquiry }: CtaFooterSectionProps) {
  return (
    <>
      {/* Classic Navy CTA Banner */}
      <section id="contact" className="max-w-6xl mx-auto px-6 pb-20">
        <div className="relative rounded-xl bg-navy-900 border border-gold-400/25 px-8 py-10 sm:px-12 sm:py-12 overflow-hidden shadow-floating">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-start sm:items-center gap-6">
              <div className="w-14 h-14 rounded-lg border border-gold-400/40 bg-navy-800/90 flex items-center justify-center shrink-0 text-gold-400">
                <DerrickMark className="w-8 h-8" />
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-snug mb-2 text-balance">
                  Powering Reliable Hydrocarbon
                  <br className="hidden sm:inline" /> Operations Worldwide
                </h2>
                <p className="text-xs sm:text-sm text-white/75 max-w-lg leading-relaxed">
                  Partner with an engineering-led energy firm committed to safety, uptime, and enduring reservoir value.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenInquiry()}
              className="px-7 py-3.5 min-h-[44px] rounded bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs uppercase tracking-[0.18em] font-bold transition-colors shadow-lg shrink-0 inline-flex items-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
            >
              Partner With Us <span aria-hidden="true">&rsaquo;</span>
            </button>
          </div>
        </div>
      </section>

      {/* Classic Footer */}
      <footer className="border-t border-stone bg-white py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <p>&copy; 2026 Aurelian Energy Partners Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 uppercase tracking-[0.14em] text-[10px] font-semibold text-navy-800">
            {REGIONAL_OFFICES.map((office, index) => (
              <React.Fragment key={office.city}>
                <button
                  type="button"
                  onClick={() => onOpenInquiry(office.city)}
                  title={`${office.region} — ${office.focus}`}
                  className="py-1.5 px-1 hover:text-gold-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 rounded-sm"
                >
                  {office.city}
                </button>
                {index < REGIONAL_OFFICES.length - 1 && (
                  <span aria-hidden="true" className="text-slate-400">
                    &bull;
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
