import React from 'react';
import { CORE_SERVICES, ServiceItem } from '../data/energyData';
import { ServiceIcon } from './Icons';

interface CoreServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onViewAllScopes: () => void;
}

export function CoreServicesSection({
  onSelectService,
  onViewAllScopes,
}: CoreServicesSectionProps) {
  return (
    <section id="services" className="max-w-6xl mx-auto px-6 pt-20 pb-20">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-11">
        <div>
          <span className="text-[11px] uppercase tracking-[0.24em] text-gold-600 font-semibold block mb-2">
            Integrated Capabilities
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-navy-900 tracking-tight text-balance">
            Core Hydrocarbon Services
          </h2>
          <div className="w-16 h-[2.5px] bg-gold-500 mt-4" />
        </div>

        <button
          type="button"
          onClick={onViewAllScopes}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-2 text-xs uppercase tracking-[0.14em] font-semibold text-navy-900 hover:text-gold-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 rounded-sm"
        >
          View Full Scope
          <span className="text-gold-600 text-sm" aria-hidden="true">
            &rsaquo;
          </span>
        </button>
      </div>

      {/* 3x2 Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CORE_SERVICES.map((service) => (
          <article
            key={service.id}
            className="group bg-white border border-stone rounded-lg p-7 shadow-card hover:shadow-card-hover hover:border-gold-400/60 transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 group-hover:bg-navy-800 transition-colors">
                  <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-semibold text-gold-600 tabular-nums tracking-wider block mb-0.5">
                    {service.code}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-navy-900 leading-snug">
                    {service.title}
                  </h3>
                </div>
              </div>
              <p className="text-[13px] text-slate-600 leading-relaxed mb-5">
                {service.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-stone/70 flex items-center justify-between gap-4">
              <span className="text-[11px] text-slate-500 truncate">
                {service.standards.slice(0, 2).join(' · ')}
              </span>
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="inline-flex items-center gap-1.5 min-h-[40px] text-[11px] uppercase tracking-[0.16em] font-semibold text-gold-600 group-hover:text-navy-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 rounded-sm"
              >
                Inspect Scope <span aria-hidden="true">&rsaquo;</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
