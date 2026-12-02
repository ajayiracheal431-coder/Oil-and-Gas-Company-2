import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_IMAGE, KPI_STATS } from '../data/energyData';
import { KpiIcon } from './Icons';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="relative bg-navy-950 text-white overflow-hidden pb-24">
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          fallbackLabel="Aurelian Energy Partners"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div className="hero-gradient absolute inset-0" />

        {/* 3-Zone Top Bar Contract */}
        <div className="relative z-20 max-w-6xl mx-auto px-6 pt-6 pb-5 flex items-center justify-between gap-8 border-b border-white/10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#"
            className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 rounded-sm"
          >
            Aurelian Energy Partners
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.16em] text-white/85 font-medium"
          >
            <a
              href="#services"
              className="whitespace-nowrap shrink-0 hover:text-gold-300 hover:underline underline-offset-8 decoration-gold-400/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 rounded-sm"
            >
              Capabilities
            </a>
            <a
              href="#excellence"
              className="whitespace-nowrap shrink-0 hover:text-gold-300 hover:underline underline-offset-8 decoration-gold-400/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 rounded-sm"
            >
              Standards
            </a>
            <a
              href="#sectors"
              className="whitespace-nowrap shrink-0 hover:text-gold-300 hover:underline underline-offset-8 decoration-gold-400/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 rounded-sm"
            >
              Value Chain
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 hover:text-gold-300 hover:underline underline-offset-8 decoration-gold-400/70 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 rounded-sm"
            >
              Offices
            </a>
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 min-h-[40px] rounded bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs uppercase tracking-[0.15em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
            >
              Contact Desk
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-white/20 bg-navy-900/70 text-white hover:border-gold-400/60 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden relative z-20 max-w-6xl mx-auto px-6 py-4 bg-navy-900/95 border-b border-white/10">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-3 text-xs uppercase tracking-[0.16em] text-white/90 font-medium">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 border-b border-white/10 hover:text-gold-300"
              >
                Capabilities
              </a>
              <a
                href="#excellence"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 border-b border-white/10 hover:text-gold-300"
              >
                Standards
              </a>
              <a
                href="#sectors"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 border-b border-white/10 hover:text-gold-300"
              >
                Value Chain
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 border-b border-white/10 hover:text-gold-300"
              >
                Offices
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="mt-2 w-full py-3 rounded bg-gold-500 text-navy-950 font-semibold uppercase tracking-[0.15em] cursor-pointer"
              >
                Contact Desk
              </button>
            </nav>
          </div>
        )}

        {/* Editorial Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-14 pb-12 sm:pt-18 sm:pb-14">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold-300 font-semibold mb-3">
            Global Hydrocarbon Engineering · Asset Stewardship
          </p>
          <h1
            className="font-serif font-semibold tracking-tight leading-[1.12] max-w-2xl text-white text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
          >
            Enduring Infrastructure for Critical Energy Basins
          </h1>
          <p className="mt-5 text-sm sm:text-base text-white/80 max-w-xl leading-relaxed">
            Engineering, procurement, turnaround execution, and integrity assurance across upstream reservoirs, midstream corridors, and coastal LNG export terminals.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="px-6 py-3 min-h-[44px] rounded bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs uppercase tracking-[0.16em] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
            >
              Request Engineering Brief
            </button>
            <a
              href="#services"
              className="px-6 py-3 min-h-[44px] inline-flex items-center rounded border border-white/25 hover:border-gold-400/70 bg-navy-900/50 text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
            >
              Explore Capabilities
            </a>
          </div>
        </div>
      </header>

      {/* Floating KPI Stats Bar */}
      <section aria-label="Operational Key Metrics" className="relative z-20 max-w-6xl mx-auto px-6 -mt-14">
        <div className="bg-navy-900 border border-gold-400/25 rounded-xl shadow-floating px-6 py-7 md:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 lg:divide-x divide-white/10">
            {KPI_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`flex items-center gap-4 ${
                  idx === 0 ? 'lg:pr-4' : idx === KPI_STATS.length - 1 ? 'lg:pl-6' : 'lg:px-6'
                }`}
              >
                <div className="w-12 h-12 rounded-full border border-gold-400/35 bg-navy-800/80 flex items-center justify-center shrink-0 text-gold-400">
                  <KpiIcon iconKey={stat.iconKey} className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif text-3xl font-bold text-white leading-none tabular-nums">
                    {stat.value}
                  </div>
                  <p className="text-[11px] text-white/75 mt-1.5 leading-snug">
                    {stat.labelLine1}
                    <br />
                    {stat.labelLine2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
