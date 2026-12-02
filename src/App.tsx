/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CoreServicesSection } from './components/CoreServicesSection';
import { CtaFooterSection } from './components/CtaFooterSection';
import { HeroSection } from './components/HeroSection';
import { InquiryModal } from './components/InquiryModal';
import { PedigreeSection } from './components/PedigreeSection';
import { ScopeDetailModal, ScopeModalMode } from './components/ScopeDetailModal';
import { SectorsBentoSection } from './components/SectorsBentoSection';
import { OperationalScope } from './data/energyData';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedScope, setSelectedScope] = useState<OperationalScope>('Upstream Drilling & Subsea');
  const [selectedOffice, setSelectedOffice] = useState<string>('Houston');
  const [scopeModalMode, setScopeModalMode] = useState<ScopeModalMode>(null);

  const handleOpenInquiry = (office?: string, scope?: OperationalScope) => {
    if (office) setSelectedOffice(office);
    if (scope) setSelectedScope(scope);
    setScopeModalMode(null);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-alabaster text-navy-900">
      <HeroSection onOpenInquiry={() => handleOpenInquiry()} />

      <main>
        <CoreServicesSection
          onSelectService={(service) => setScopeModalMode({ type: 'service', item: service })}
          onViewAllScopes={() => setScopeModalMode({ type: 'all-services' })}
        />

        <PedigreeSection />

        <SectorsBentoSection
          onSelectSector={(sector) => setScopeModalMode({ type: 'sector', item: sector })}
          onExplorePortfolio={() => setScopeModalMode({ type: 'all-sectors' })}
        />

        <CtaFooterSection onOpenInquiry={(city) => handleOpenInquiry(city)} />
      </main>

      <ScopeDetailModal
        mode={scopeModalMode}
        onClose={() => setScopeModalMode(null)}
        onRequestBriefing={(scope) => handleOpenInquiry(undefined, scope)}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        initialScope={selectedScope}
        initialOffice={selectedOffice}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
