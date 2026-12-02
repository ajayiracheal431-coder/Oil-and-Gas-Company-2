import React from 'react';

export function DerrickMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
    >
      <path d="M12 2L17 22H7L12 2Z" />
      <path d="M8.5 14H15.5" />
      <path d="M9.8 9H14.2" />
      <path d="M4 22H20" />
    </svg>
  );
}

export function KpiIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey: 'clock' | 'derrick' | 'shield' | 'globe';
  className?: string;
}) {
  switch (iconKey) {
    case 'clock':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'derrick':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M12 2L17 22H7L12 2Z" />
          <path d="M5 22H19" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case 'globe':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
  }
}

export function ServiceIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey: 'drill' | 'pipeline' | 'refinery' | 'integrity' | 'lng' | 'safety';
  className?: string;
}) {
  switch (iconKey) {
    case 'drill':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M12 2v16M7 22h10M9 6h6M8 12h8" />
          <path d="M10 22l2-4 2 4" />
        </svg>
      );
    case 'pipeline':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M3 10h18M3 14h18M7 7v10M17 7v10" />
        </svg>
      );
    case 'refinery':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M4 21V9l5 3V9l5 3V4h6v17H4z" />
        </svg>
      );
    case 'integrity':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" />
          <circle cx="12" cy="11" r="2.5" />
        </svg>
      );
    case 'lng':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M12 2c3 4 5 7 5 10.5a5 5 0 1 1-10 0C7 9 9 6 12 2z" />
        </svg>
      );
    case 'safety':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <path d="M12 9v4M12 17h.01" />
        </svg>
      );
  }
}

export function PillarIcon({
  iconKey,
  className = 'w-5 h-5',
}: {
  iconKey: 'user' | 'clock' | 'spec' | 'globe' | 'shield' | 'team';
  className?: string;
}) {
  switch (iconKey) {
    case 'user':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case 'clock':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3.5 2" />
        </svg>
      );
    case 'spec':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    case 'globe':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
        </svg>
      );
    case 'shield':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M12 3l7 3v6c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3z" />
          <path d="M9.5 12l2 2 3.5-3.5" />
        </svg>
      );
    case 'team':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
  }
}

export function PetrochemicalSchematic({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="petroGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#C9A45C" strokeWidth="0.4" strokeOpacity="0.16" />
        </pattern>
      </defs>
      <rect width="420" height="280" fill="url(#petroGrid)" />
      {/* Distillation & Cracking Columns */}
      <rect x="64" y="34" width="28" height="148" rx="14" stroke="#C9A45C" strokeWidth="1.2" strokeOpacity="0.5" />
      <line x1="64" y1="68" x2="92" y2="68" stroke="#C9A45C" strokeWidth="0.8" strokeOpacity="0.35" />
      <line x1="64" y1="102" x2="92" y2="102" stroke="#C9A45C" strokeWidth="0.8" strokeOpacity="0.35" />
      <line x1="64" y1="136" x2="92" y2="136" stroke="#C9A45C" strokeWidth="0.8" strokeOpacity="0.35" />

      <rect x="132" y="54" width="36" height="128" rx="10" stroke="#DEC28B" strokeWidth="1.2" strokeOpacity="0.45" />
      <line x1="132" y1="88" x2="168" y2="88" stroke="#DEC28B" strokeWidth="0.8" strokeOpacity="0.35" />
      <line x1="132" y1="122" x2="168" y2="122" stroke="#DEC28B" strokeWidth="0.8" strokeOpacity="0.35" />

      {/* Pressurized Manifold & Header Runs */}
      <path
        d="M92 56 H220 V110 H368 M168 96 H260 V146 H368 M92 152 H320 V74 H368"
        stroke="#C9A45C"
        strokeWidth="1.35"
        strokeOpacity="0.6"
      />
      {/* Valve Nodes */}
      <circle cx="220" cy="82" r="5" fill="#081526" stroke="#DEC28B" strokeWidth="1.4" />
      <circle cx="260" cy="122" r="5" fill="#081526" stroke="#DEC28B" strokeWidth="1.4" />
      <circle cx="320" cy="110" r="6" fill="#081526" stroke="#DEC28B" strokeWidth="1.4" />
      <circle cx="320" cy="110" r="2" fill="#C9A45C" />
      {/* Base Foundation Line */}
      <line x1="36" y1="184" x2="384" y2="184" stroke="#C9A45C" strokeWidth="0.9" strokeOpacity="0.4" />
    </svg>
  );
}
