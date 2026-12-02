import React from 'react';
import { PEDIGREE_IMAGE, PEDIGREE_PILLARS } from '../data/energyData';
import { PillarIcon } from './Icons';
import { ResilientImage } from './ResilientImage';

export function PedigreeSection() {
  return (
    <section id="excellence" className="bg-white border-y border-stone">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Full-Height Photo */}
        <div className="lg:col-span-5 relative min-h-[380px] lg:min-h-[540px] overflow-hidden">
          <ResilientImage
            src={PEDIGREE_IMAGE.src}
            alt={PEDIGREE_IMAGE.alt}
            fallbackLabel="Field Discipline & Asset Integrity"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold-300 font-semibold mb-1">
              Field Discipline · API Certified
            </p>
            <p className="font-serif text-lg sm:text-xl leading-snug">
              Zero-Harm Execution Across High-Pressure Assets
            </p>
          </div>
        </div>

        {/* Right 6-Pillar Grid */}
        <div className="lg:col-span-7 px-6 py-14 sm:px-12 lg:px-16 lg:py-20 flex flex-col justify-center">
          <span className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold mb-2">
            Institutional Pedigree
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 leading-tight mb-10 text-balance">
            Trusted by Energy Majors.
            <br />
            Engineered for Permanence.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {PEDIGREE_PILLARS.map((pillar) => (
              <div key={pillar.id} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold-400/50 bg-alabaster flex items-center justify-center shrink-0 text-gold-600">
                  <PillarIcon iconKey={pillar.iconKey} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900 mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
