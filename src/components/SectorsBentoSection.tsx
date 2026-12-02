import React from 'react';
import { SECTORS, SectorItem } from '../data/energyData';
import { PetrochemicalSchematic } from './Icons';
import { ResilientImage } from './ResilientImage';

interface SectorsBentoSectionProps {
  onSelectSector: (sector: SectorItem) => void;
  onExplorePortfolio: () => void;
}

export function SectorsBentoSection({
  onSelectSector,
  onExplorePortfolio,
}: SectorsBentoSectionProps) {
  return (
    <section id="sectors" className="max-w-6xl mx-auto px-6 pt-20 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold block mb-2">
            Sectors We Power
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 tracking-tight max-w-xl leading-tight text-balance">
            Engineering Confidence Across Every Hydrocarbon Chain
          </h2>
          <div className="w-16 h-[2.5px] bg-gold-500 mt-4" />
        </div>

        <button
          type="button"
          onClick={onExplorePortfolio}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-2 text-xs uppercase tracking-[0.14em] font-semibold text-navy-900 hover:text-gold-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 rounded-sm"
        >
          Explore Sector Portfolio
          <span className="text-gold-600 text-sm" aria-hidden="true">
            &rsaquo;
          </span>
        </button>
      </div>

      <p className="text-sm text-slate-600 max-w-2xl mb-10 leading-relaxed">
        From deepwater production platforms to coastal export terminals, we deliver technical assurance and operational continuity across the world&apos;s vital energy corridors.
      </p>

      {/* Asymmetric 5-Card Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SECTORS.map((sector) => {
          const isFeatured = Boolean(sector.featured);

          return (
            <button
              key={sector.id}
              type="button"
              onClick={() => onSelectSector(sector)}
              className={`group relative rounded-xl overflow-hidden text-left shadow-card border border-navy-900/10 block w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 ${
                isFeatured
                  ? 'min-h-[360px] lg:row-span-2 lg:min-h-[520px]'
                  : 'min-h-[250px]'
              }`}
            >
              {sector.imageSrc ? (
                <>
                  <ResilientImage
                    src={sector.imageSrc}
                    alt={sector.imageAlt}
                    fallbackLabel={sector.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="bento-overlay absolute inset-0" />
                </>
              ) : (
                /* Slot 5: Architectural Midnight Navy & Gold Technical Schematic Card */
                <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950">
                  <PetrochemicalSchematic className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                  <div className="bento-overlay absolute inset-0" />
                </div>
              )}

              <div
                className={`relative z-10 h-full flex flex-col text-white ${
                  isFeatured
                    ? 'p-7 justify-between'
                    : 'p-6 justify-end'
                }`}
              >
                {isFeatured ? (
                  <>
                    <div className="pt-4">
                      <span className="inline-block w-8 h-[2px] bg-gold-400 mb-3" />
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gold-300 font-medium mb-2">
                        {sector.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold leading-snug mb-3">
                        {sector.title}
                      </h3>
                      <p className="text-xs text-white/85 leading-relaxed max-w-xs">
                        {sector.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] font-semibold text-gold-300 group-hover:text-white transition-colors">
                      View Sector Brief <span aria-hidden="true">&rsaquo;</span>
                    </span>
                  </>
                ) : (
                  <>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gold-300 font-medium mb-1">
                      {sector.subtitle}
                    </p>
                    <h3 className="font-serif text-xl font-semibold leading-snug mb-2">
                      {sector.title}
                    </h3>
                    <p className="text-xs text-white/85 leading-relaxed mb-4">
                      {sector.summary}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-gold-300 group-hover:text-white transition-colors">
                      View Sector Brief <span aria-hidden="true">&rsaquo;</span>
                    </span>
                  </>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
