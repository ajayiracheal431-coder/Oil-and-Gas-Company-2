import React, { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import {
  CORE_SERVICES,
  OperationalScope,
  SECTORS,
  SectorItem,
  ServiceItem,
} from '../data/energyData';
import { ServiceIcon } from './Icons';

export type ScopeModalMode =
  | { type: 'service'; item: ServiceItem }
  | { type: 'sector'; item: SectorItem }
  | { type: 'all-services' }
  | { type: 'all-sectors' }
  | null;

interface ScopeDetailModalProps {
  mode: ScopeModalMode;
  onClose: () => void;
  onRequestBriefing: (scope: OperationalScope) => void;
}

export function ScopeDetailModal({
  mode,
  onClose,
  onRequestBriefing,
}: ScopeDetailModalProps) {
  useEffect(() => {
    if (!mode) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scope-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-navy-950/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white border border-stone rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close scope details"
          className="absolute top-4 right-4 w-11 h-11 rounded-lg flex items-center justify-center text-slate-500 hover:text-navy-900 hover:bg-alabaster transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
        >
          <X className="w-5 h-5" />
        </button>

        {(mode.type === 'service' || mode.type === 'sector') && (
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold block mb-1.5">
              {mode.type === 'service'
                ? `Discipline ${mode.item.code}`
                : mode.item.subtitle}
            </span>
            <h3
              id="scope-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-navy-900 pr-10 mb-3"
            >
              {mode.item.title}
            </h3>

            {/* Unboxed Metadata Line */}
            <p className="text-xs text-slate-500 mb-6">
              <span>{mode.item.standards.join(' · ')}</span>
              {mode.type === 'service' && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span>{mode.item.mobilizationWindow}</span>
                </>
              )}
            </p>

            <p className="text-sm text-slate-700 leading-relaxed mb-6 pb-6 border-b border-stone">
              {mode.item.summary}
            </p>

            <h4 className="text-xs uppercase tracking-[0.18em] font-semibold text-navy-900 mb-3">
              Key Engineering Deliverables
            </h4>
            <ul className="space-y-2.5 mb-8">
              {mode.item.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <Check className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 pt-4 border-t border-stone">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 min-h-[44px] rounded border border-stone text-navy-900 hover:bg-alabaster text-xs uppercase tracking-[0.15em] font-semibold transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onRequestBriefing(mode.item.scope)}
                className="px-6 py-2.5 min-h-[44px] rounded bg-navy-900 hover:bg-navy-800 text-gold-400 text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Request Briefing for This Scope
              </button>
            </div>
          </div>
        )}

        {mode.type === 'all-services' && (
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold block mb-1.5">
              Integrated Capabilities Directory
            </span>
            <h3
              id="scope-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-navy-900 pr-10 mb-6"
            >
              Full Hydrocarbon Engineering Scope
            </h3>

            <div className="divide-y divide-stone border-y border-stone mb-6">
              {CORE_SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 mt-0.5">
                      <ServiceIcon iconKey={service.iconKey} className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-semibold text-navy-900">
                        {service.code}. {service.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {service.standards.join(' · ')} · {service.mobilizationWindow}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestBriefing(service.scope)}
                    className="px-4 py-2 min-h-[40px] rounded border border-stone hover:border-gold-500 text-navy-900 hover:text-gold-600 text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Select Scope
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 min-h-[44px] rounded bg-navy-900 text-gold-400 hover:bg-navy-800 text-xs uppercase tracking-[0.15em] font-semibold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {mode.type === 'all-sectors' && (
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold-600 font-semibold block mb-1.5">
              Value Chain Coverage
            </span>
            <h3
              id="scope-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-navy-900 pr-10 mb-6"
            >
              Sector Engineering Portfolio
            </h3>

            <div className="divide-y divide-stone border-y border-stone mb-6">
              {SECTORS.map((sector) => (
                <div
                  key={sector.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h4 className="font-serif text-base font-semibold text-navy-900">
                      {sector.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {sector.subtitle} · {sector.standards.join(' · ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestBriefing(sector.scope)}
                    className="px-4 py-2 min-h-[40px] rounded border border-stone hover:border-gold-500 text-navy-900 hover:text-gold-600 text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request Brief
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 min-h-[44px] rounded bg-navy-900 text-gold-400 hover:bg-navy-800 text-xs uppercase tracking-[0.15em] font-semibold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
