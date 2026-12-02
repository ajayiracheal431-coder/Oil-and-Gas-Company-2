export type OperationalScope =
  | 'Upstream Drilling & Subsea'
  | 'Midstream Pipeline & Storage'
  | 'Downstream Refining & Turnaround'
  | 'Asset Integrity & NDT Assurance'
  | 'LNG & Gas Monetization'
  | 'Process Safety & HSE Governance';

export interface KpiStat {
  id: string;
  value: string;
  labelLine1: string;
  labelLine2: string;
  iconKey: 'clock' | 'derrick' | 'shield' | 'globe';
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  scope: OperationalScope;
  standards: string[];
  deliverables: string[];
  mobilizationWindow: string;
  iconKey: 'drill' | 'pipeline' | 'refinery' | 'integrity' | 'lng' | 'safety';
}

export interface PedigreePillar {
  id: string;
  title: string;
  description: string;
  iconKey: 'user' | 'clock' | 'spec' | 'globe' | 'shield' | 'team';
}

export interface SectorItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  scope: OperationalScope;
  standards: string[];
  deliverables: string[];
  featured?: boolean;
  imageSrc?: string;
  imageAlt: string;
}

export interface RegionalOffice {
  city: string;
  region: string;
  focus: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_refinery_night_1795849227702.jpg',
  alt: 'Coastal petroleum refinery and distillation columns illuminated at dusk',
};

export const PEDIGREE_IMAGE = {
  src: '/src/assets/images/engineer_field_inspection_1795849227717.jpg',
  alt: 'Senior petroleum engineer inspecting structural steel piping and pressure gauges',
};

export const KPI_STATS: KpiStat[] = [
  {
    id: 'heritage',
    value: '35+',
    labelLine1: 'Years of Basin',
    labelLine2: 'Heritage',
    iconKey: 'clock',
  },
  {
    id: 'turnarounds',
    value: '420+',
    labelLine1: 'Field & Refinery',
    labelLine2: 'Turnarounds',
    iconKey: 'derrick',
  },
  {
    id: 'integrity',
    value: '99.8%',
    labelLine1: 'API & HSE',
    labelLine2: 'Integrity Score',
    iconKey: 'shield',
  },
  {
    id: 'dispatch',
    value: '24/7',
    labelLine1: 'Global Dispatch &',
    labelLine2: 'Control Command',
    iconKey: 'globe',
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'upstream',
    code: '01',
    title: 'Upstream Exploration & Drilling',
    summary:
      'Seismic reservoir characterization, directional drilling, and deepwater well completion engineered to maximize recovery factors safely.',
    scope: 'Upstream Drilling & Subsea',
    standards: ['API RP 2A', 'API Spec 6A', 'ISO 13628'],
    deliverables: [
      '3D seismic interpretation & reservoir geomechanics',
      'Extended-reach & HPHT well trajectory engineering',
      'Subsea tree & umbilical commissioning oversight',
    ],
    mobilizationWindow: '14–21 days global field deployment',
    iconKey: 'drill',
  },
  {
    id: 'midstream',
    code: '02',
    title: 'Midstream Pipeline Engineering',
    summary:
      'High-pressure transmission corridors, automated compressor stations, and SCADA leak-detection systems built across demanding terrain.',
    scope: 'Midstream Pipeline & Storage',
    standards: ['ASME B31.4', 'ASME B31.8', 'API 1160'],
    deliverables: [
      'Hydraulic surge & multiphase flow assurance modeling',
      'Horizontal directional drilling for river & coastal crossings',
      'Fiber-optic & SCADA real-time leak telemetry integration',
    ],
    mobilizationWindow: '10–14 days corridor survey launch',
    iconKey: 'pipeline',
  },
  {
    id: 'refining',
    code: '03',
    title: 'Refining & Process Turnarounds',
    summary:
      'Catalytic cracking optimization, hydrotreating revamps, and scheduled plant turnarounds that elevate distillate yields and unit reliability.',
    scope: 'Downstream Refining & Turnaround',
    standards: ['API 510', 'API 570', 'ASME Sec. VIII'],
    deliverables: [
      'Critical-path turnaround scheduling & blind-to-blind execution',
      'FCCU, hydrocracker, and distillation column revamps',
      'Heat exchanger network pinch & energy recovery audits',
    ],
    mobilizationWindow: '30–60 days pre-turnaround readiness',
    iconKey: 'refinery',
  },
  {
    id: 'integrity',
    code: '04',
    title: 'Asset Integrity & NDT Assurance',
    summary:
      'Phased-array ultrasonic diagnostics, corrosion modeling, and API-certified fitness-for-service assessments for pressure vessels.',
    scope: 'Asset Integrity & NDT Assurance',
    standards: ['API 579-1', 'API 653', 'ASNT SNT-TC-1A'],
    deliverables: [
      'Risk-based inspection (RBI) programs for aging facilities',
      'Phased-array ultrasonic & TOFD weld integrity scanning',
      'Remaining-life & fitness-for-service certification',
    ],
    mobilizationWindow: '72-hour rapid NDT mobilization',
    iconKey: 'integrity',
  },
  {
    id: 'lng',
    code: '05',
    title: 'LNG & Gas Monetization',
    summary:
      'Cryogenic liquefaction trains, flare-gas capture modules, and gas-to-power infrastructure turning stranded gas into export-grade fuel.',
    scope: 'LNG & Gas Monetization',
    standards: ['NFPA 59A', 'EN 1473', 'ISO 16903'],
    deliverables: [
      'Acid-gas removal, dehydration, and NGL fractionation design',
      'Modular mid-scale liquefaction & cryogenic tank engineering',
      'Associated flare-gas recovery & compression packages',
    ],
    mobilizationWindow: '21–30 days FEED kickoff',
    iconKey: 'lng',
  },
  {
    id: 'hse',
    code: '06',
    title: 'Process Safety & HSE Governance',
    summary:
      'HAZOP studies, blowout prevention audits, and emissions abatement frameworks safeguarding personnel, reserves, and host environments.',
    scope: 'Process Safety & HSE Governance',
    standards: ['OSHA 1910.119', 'IEC 61511', 'ISO 14001'],
    deliverables: [
      'Quantitative Risk Assessment (QRA) & SIL verification',
      'Well-control barrier verification & BOP compliance audits',
      'Fugitive methane detection & LDAR abatement programs',
    ],
    mobilizationWindow: '5–10 days audit team arrival',
    iconKey: 'safety',
  },
];

export const PEDIGREE_PILLARS: PedigreePillar[] = [
  {
    id: 'reservoir',
    title: 'Reservoir Mastery',
    description:
      'Multidisciplinary petroleum engineers steeped in complex onshore and deepwater geology.',
    iconKey: 'user',
  },
  {
    id: 'telemetry',
    title: 'Precision Telemetry',
    description:
      'Continuous downhole and pipeline diagnostics enabling decisive executive oversight.',
    iconKey: 'clock',
  },
  {
    id: 'rigor',
    title: 'API & ASME Rigor',
    description:
      'Full alignment with API, ASME, ISO 14001, and sovereign regulatory mandates.',
    iconKey: 'spec',
  },
  {
    id: 'mobilization',
    title: 'Global Mobilization',
    description:
      'Strategic logistics bases positioned across West Africa, the North Sea, and the Gulf.',
    iconKey: 'globe',
  },
  {
    id: 'mitigation',
    title: 'Risk Mitigation',
    description:
      'Proactive integrity engineering to prevent unplanned shutdowns and containment loss.',
    iconKey: 'shield',
  },
  {
    id: 'commercial',
    title: 'Commercial Alignment',
    description:
      "Bespoke EPCM structures tailored to each operator's capital and production targets.",
    iconKey: 'team',
  },
];

export const SECTORS: SectorItem[] = [
  {
    id: 'deepwater',
    title: 'Deepwater & Offshore Production',
    subtitle: 'FPSO Topsides · Subsea Tie-Backs',
    summary:
      'Integrated topside engineering, subsea umbilical assurance, and floating production integrity across ultra-deep basins.',
    scope: 'Upstream Drilling & Subsea',
    standards: ['API RP 2FPS', 'DNV-OS-E401', 'NORSOK Z-015'],
    deliverables: [
      'FPSO mooring & riser fatigue life extension',
      'Subsea manifold & control umbilical integrity testing',
      'Offshore brownfield debottlenecking campaigns',
    ],
    featured: true,
    imageSrc: '/src/assets/images/sector_deepwater_platform_1795849227859.jpg',
    imageAlt: 'Deepwater offshore production platform illuminated at twilight',
  },
  {
    id: 'export-terminals',
    title: 'Refining & Export Terminals',
    subtitle: 'Distillation · Marine Jetties',
    summary:
      'Turnkey distillation upgrades and high-capacity crude loading terminals engineered for continuous throughput.',
    scope: 'Downstream Refining & Turnaround',
    standards: ['API 2610', 'OCIMF MEG4', 'ASME B31.3'],
    deliverables: [
      'Marine loading arm & vapor recovery system retrofits',
      'Crude distillation & vacuum tower internals revamp',
      'Single-point mooring (SPM) & offshore jetty upgrades',
    ],
    imageSrc: '/src/assets/images/sector_export_terminal_1795849229816.jpg',
    imageAlt: 'Coastal refining complex and marine export terminal at dusk',
  },
  {
    id: 'tank-farms',
    title: 'Tank Farms & Midstream',
    subtitle: 'Strategic Storage · Custody Metering',
    summary:
      'Strategic-reserve storage facilities, custody metering, and cross-country transmission pipelines.',
    scope: 'Midstream Pipeline & Storage',
    standards: ['API 650', 'API 653', 'API MPMS'],
    deliverables: [
      'Geodesic dome & floating-roof tank design and rehabilitation',
      'Fiscal custody-transfer metering skids & prover loops',
      'Pump station automation & cathodic protection corridors',
    ],
    imageSrc: '/src/assets/images/sector_tank_farm_1795849229208.jpg',
    imageAlt: 'Aerial view of geometric petroleum storage tank farm and manifold corridors',
  },
  {
    id: 'cryogenic-lng',
    title: 'Cryogenic LNG & LPG',
    subtitle: 'Liquefaction · Pressurized Spheres',
    summary:
      'Pressurized spherical storage and modular liquefaction assets delivering cleaner baseload energy worldwide.',
    scope: 'LNG & Gas Monetization',
    standards: ['API 620', 'NFPA 59A', 'EN 14620'],
    deliverables: [
      'Horton sphere design, post-weld heat treatment, and hydrotest',
      'Cryogenic boil-off gas re-condensation & compressor trains',
      'Small-to-mid-scale LNG bunkering & regasification skids',
    ],
    imageSrc: '/src/assets/images/sector_lng_cryogenic_1795849229511.jpg',
    imageAlt: 'Spherical pressurized cryogenic LNG storage tanks and processing towers at dusk',
  },
  {
    id: 'petrochemicals',
    title: 'Petrochemical Complexes',
    subtitle: 'Process Manifolds · Feedstock Integration',
    summary:
      'High-specification process piping, manifold engineering, and plant modernization for industrial feedstocks.',
    scope: 'Downstream Refining & Turnaround',
    standards: ['ASME B31.3', 'API 574', 'ISO 15649'],
    deliverables: [
      'Ethylene cracker & aromatics complex piping stress analysis',
      'High-alloy manifold fabrication & valve actuation packages',
      'Process safety instrumented systems (SIS) modernization',
    ],
    imageAlt: 'Architectural schematic of high-pressure petrochemical process manifolds',
  },
];

export const REGIONAL_OFFICES: RegionalOffice[] = [
  {
    city: 'Houston',
    region: 'Americas & Gulf of Mexico',
    focus: 'Deepwater Subsea & Refining EPCM',
  },
  {
    city: 'Aberdeen',
    region: 'North Sea & European Shelf',
    focus: 'Offshore Asset Integrity & Decommissioning',
  },
  {
    city: 'Lagos',
    region: 'West African Basins',
    focus: 'Deepwater Tie-Backs & Gas Monetization',
  },
  {
    city: 'Abu Dhabi',
    region: 'Middle East & Arabian Gulf',
    focus: 'Sour Gas Processing & Export Terminals',
  },
];

export const OPERATIONAL_SCOPE_OPTIONS: OperationalScope[] = [
  'Upstream Drilling & Subsea',
  'Midstream Pipeline & Storage',
  'Downstream Refining & Turnaround',
  'Asset Integrity & NDT Assurance',
  'LNG & Gas Monetization',
  'Process Safety & HSE Governance',
];
