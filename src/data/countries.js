export const AXES = [
  { key: "transparency_accountability", label: "Transparency &\nAccountability", shortLabel: "Transparency" },
  { key: "promotion_innovation", label: "Promotion of\nInnovation", shortLabel: "Innovation" },
  { key: "geopolitical_considerations", label: "Geopolitical\nConsiderations", shortLabel: "Geopolitics" },
  { key: "societal_wellbeing", label: "Societal\nWellbeing", shortLabel: "Wellbeing" },
  { key: "state_capacity_to_govern", label: "State Capacity\nto Govern", shortLabel: "State Capacity" },
];

export const COUNTRIES = [
  {
    id: "us",
    name: "United States",
    flag: "🇺🇸",
    color: "#3B82F6",
    scores: {
      transparency_accountability: 3,
      promotion_innovation: 9,
      geopolitical_considerations: 9,
      societal_wellbeing: 2,
      state_capacity_to_govern: 4,
    },
    // 2024 scores reflect the Biden administration's posture before January 2025
    scores2024: {
      transparency_accountability: 6,
      promotion_innovation: 7,
      geopolitical_considerations: 8,
      societal_wellbeing: 6,
      state_capacity_to_govern: 6,
    },
    axes: {
      transparency_accountability: {
        reasoning:
          "The Trump administration rolled back Biden-era disclosure requirements and weakened federal transparency obligations. Federal deregulation has shifted oversight to individual states, creating a fragmented patchwork rather than coherent national standards. No mandatory AI impact assessments at the federal level.",
        policies: [
          "Executive Order 14365 (Dec 2025): DOJ Litigation Task Force challenging state AI laws",
          "Rollback of Biden-era AI disclosure requirements",
          "NIST AI Risk Management Framework (voluntary, non-binding)",
          "No federal mandatory AI transparency legislation passed",
        ],
        sources: ["IAPP State AI Legislation Tracker", "Federal Register – EO 14365", "NIST RMF Documentation"],
      },
      promotion_innovation: {
        reasoning:
          "Innovation promotion is the clear top priority of US AI policy in 2025. The AI Action Plan outlines 90+ federal actions to accelerate AI development. The Genesis Mission commits multi-billion dollar DOE resources. Streamlined permitting for large AI data centers signals government-backed infrastructure buildout.",
        policies: [
          "AI Action Plan (July 2025): 90+ federal actions across innovation and infrastructure",
          "Genesis Mission (Nov 2025): DOE multi-billion initiative using 17 National Laboratories",
          "Executive Order 14318: Streamlined permitting for AI data centers (>$500M or >100MW)",
          "Treasury Outbound Investment Security Rule: Restricts US investment in adversarial AI",
        ],
        sources: ["White House AI Action Plan", "DOE Genesis Mission Announcement", "Federal Register – EO 14318"],
      },
      geopolitical_considerations: {
        reasoning:
          "Geopolitical positioning is central to US AI policy. Export controls on advanced chips, outbound investment restrictions, and alliance-building through trusted semiconductor supply chains (Pax Silica) reflect a comprehensive strategy to maintain technological dominance and limit adversary access.",
        policies: [
          "AI Diffusion Rule: Tiered export controls on advanced AI chips",
          "Treasury Outbound Investment Security Rule",
          "Pax Silica: Trusted semiconductor supply chain initiative",
          "US–UK, US–India bilateral AI cooperation frameworks",
        ],
        sources: ["BIS Export Control Rules", "Treasury OFAC Guidelines", "State Dept. Technology Diplomacy Reports"],
      },
      societal_wellbeing: {
        reasoning:
          "Federal action on societal harms from AI is minimal under the current administration. The TAKE IT DOWN Act addresses non-consensual deepfakes but is narrow in scope. No comprehensive federal AI safety, bias, or labor-impact legislation has been enacted. Consumer protection from AI risks is largely left to states.",
        policies: [
          "TAKE IT DOWN Act (May 2025): Criminalises non-consensual intimate AI imagery; 48-hour removal deadline",
          "No federal AI bias or discrimination legislation",
          "No federal AI safety standards for high-risk applications",
          "State-level patchwork (California, Colorado, Texas) filling federal void",
        ],
        sources: ["Congress.gov – TAKE IT DOWN Act", "IAPP State AI Legislation Tracker"],
      },
      state_capacity_to_govern: {
        reasoning:
          "Federal institutional capacity for AI governance remains underdeveloped. NIST's AI Safety Institute exists but is under-resourced and advisory-only. The administration's strategy of challenging state laws while not passing federal legislation creates regulatory limbo. Expertise exists in defense/intelligence agencies but is not applied to civilian AI governance.",
        policies: [
          "NIST AI Safety Institute (advisory, limited authority)",
          "EO 14365 DOJ task force to challenge state laws",
          "No independent federal AI regulatory agency established",
          "OSTP AI advisory capacity reduced",
        ],
        sources: ["NIST AISIC", "GAO AI Governance Reports", "Congressional Research Service AI Reports"],
      },
    },
  },
  {
    id: "eu",
    name: "European Union",
    flag: "🇪🇺",
    color: "#F59E0B",
    scores: {
      transparency_accountability: 9,
      promotion_innovation: 7,
      geopolitical_considerations: 7,
      societal_wellbeing: 8,
      state_capacity_to_govern: 6,
    },
    // 2024: AI Act passed June 2024; AI Office and major innovation push followed in 2025
    scores2024: {
      transparency_accountability: 8,
      promotion_innovation: 5,
      geopolitical_considerations: 6,
      societal_wellbeing: 8,
      state_capacity_to_govern: 4,
    },
    axes: {
      transparency_accountability: {
        reasoning:
          "The EU AI Act creates the most comprehensive mandatory transparency regime in the world, requiring conformity assessments, technical documentation, human oversight measures, and incident reporting for high-risk AI systems. General-purpose AI models with systemic risk face additional obligations.",
        policies: [
          "EU AI Act: Risk-tiered framework with evaluation, disclosure, and licensing requirements",
          "General-Purpose AI Code of Practice: Voluntary compliance support for AI Act",
          "AI Act Service Desk: Expert guidance portal for stakeholders",
          "Digital Omnibus Proposal: Streamlines compliance for smaller providers",
        ],
        sources: ["EU AI Act Official Journal", "European Commission AI Office", "GPAI Code of Practice v1.0"],
      },
      promotion_innovation: {
        reasoning:
          "The EU is investing heavily in AI infrastructure and adoption while balancing regulatory requirements. AI Factories and Gigafactories provide shared compute infrastructure. The Apply AI Strategy targets 10 industrial sectors. However, compliance costs and legal uncertainty from the AI Act temper the innovation environment relative to the US.",
        policies: [
          "AI Continent Action Plan: Comprehensive innovation and sovereignty strategy",
          "AI Factories Initiative: 15+ facilities plus 5 Gigafactories for model training",
          "Apply AI Strategy: Boost AI adoption across 10 industrial sectors",
          "Data Union Strategy: Increase data availability; counter data localisation barriers",
        ],
        sources: ["European Commission AI Continent Action Plan", "EuroHPC Joint Undertaking Reports"],
      },
      geopolitical_considerations: {
        reasoning:
          "The EU is working to build strategic AI autonomy through domestic compute infrastructure and data governance. The AI Act's extraterritorial reach applies to non-EU developers. EU-US coordination on AI safety standards and participation in international forums reflects active geopolitical engagement.",
        policies: [
          "EU-US Trade and Technology Council (TTC) AI working groups",
          "AI Act: Extraterritorial application to non-EU providers serving EU markets",
          "EU Chips Act: Semiconductor supply chain resilience",
          "Participation in OECD, G7, and AI Safety Summit processes",
        ],
        sources: ["EU-US TTC Joint Statement", "EU Chips Act", "OECD AI Policy Observatory"],
      },
      societal_wellbeing: {
        reasoning:
          "Societal protection is a primary EU policy goal. The AI Act prohibits certain high-risk AI practices (social scoring, biometric mass surveillance) and imposes strict requirements on high-risk applications in employment, education, critical infrastructure, and law enforcement. Fundamental rights impact assessments are required.",
        policies: [
          "EU AI Act: Prohibitions on social scoring, real-time biometric surveillance in public spaces",
          "High-risk AI requirements: Fundamental rights impact assessments, human oversight",
          "EU AI Liability Directive (in progress): Civil liability framework for AI harms",
          "GDPR integration: AI systems must comply with existing data protection rules",
        ],
        sources: ["EU AI Act Annex III", "EU AI Liability Directive Draft", "FRA AI and Fundamental Rights Report"],
      },
      state_capacity_to_govern: {
        reasoning:
          "The EU AI Office provides central coordination, but enforcement ultimately falls to national market surveillance authorities with varying capacity. Implementation timelines are staggered, and member state readiness differs significantly. The Digital Omnibus reflects acknowledgment that regulatory capacity was overestimated.",
        policies: [
          "EU AI Office: Central coordination and GPAI model oversight",
          "National Competent Authorities: Enforcement in each member state",
          "European AI Board: Coordination across member states",
          "Staggered implementation: Prohibited practices (Feb 2025), high-risk (Aug 2026)",
        ],
        sources: ["EU AI Act – Title IX (Governance)", "European AI Office Work Programme", "European Commission Progress Reports"],
      },
    },
  },
  {
    id: "china",
    name: "China",
    flag: "🇨🇳",
    color: "#EF4444",
    scores: {
      transparency_accountability: 6,
      promotion_innovation: 8,
      geopolitical_considerations: 9,
      societal_wellbeing: 6,
      state_capacity_to_govern: 8,
    },
    // 2024: 2023 Gen AI Measures were new; major investment programmes launched in 2025
    scores2024: {
      transparency_accountability: 5,
      promotion_innovation: 7,
      geopolitical_considerations: 8,
      societal_wellbeing: 5,
      state_capacity_to_govern: 7,
    },
    axes: {
      transparency_accountability: {
        reasoning:
          "China has a layered regulatory structure with the 2023 Generative AI Measures as the backbone, requiring security assessments and content labeling. However, enforcement is uneven — strong for recommendation algorithms and content moderation, weak for synthetic content labeling in practice. State access to AI system data and outputs is mandated but public accountability mechanisms are limited.",
        policies: [
          "2023 Generative AI Measures: Security assessments, content labeling requirements",
          "Cybersecurity Law Amendment (Jan 2026): AI-specific governance provisions",
          "Recommendation Algorithm Regulations: Strong disclosure requirements",
          "Labeling Requirements: Explicit and implicit metadata for synthetic content",
        ],
        sources: ["CAC Generative AI Measures", "Cybersecurity Law Amendment Text", "SAMR Algorithm Regulations"],
      },
      promotion_innovation: {
        reasoning:
          "State-directed investment in AI is massive and sustained. The AI+ Initiative integrates AI across R&D, manufacturing, and public services. The National Trillion Yuan Guidance Fund provides 20-year patient capital for deep-tech. China's domestic large model ecosystem (DeepSeek, Qwen, Ernie) is increasingly competitive globally.",
        policies: [
          "AI+ Initiative: Integration across R&D, manufacturing, government services",
          "National Trillion Yuan Guidance Fund: 20-year deep-tech investment",
          "Big Fund 3: Semiconductor supply chain investments",
          "National Computing Power Network: Distributed AI infrastructure",
        ],
        sources: ["MIIT AI+ Action Plan", "NDRC Deep-Tech Investment Guidelines", "State Council AI Development Plan"],
      },
      geopolitical_considerations: {
        reasoning:
          "AI is central to China's comprehensive national strategy. Semiconductor supply chain self-sufficiency, military-civil fusion in AI development, and the Belt and Road Digital Silk Road all reflect deep geopolitical integration. China actively shapes AI governance norms in developing countries and UN forums to counter Western standards.",
        policies: [
          "Big Fund 3: Semiconductor independence from US export controls",
          "Military-Civil Fusion: AI development explicitly serving national security",
          "Digital Silk Road: AI infrastructure exports to Belt and Road countries",
          "China Global AI Governance Initiative: Alternative international AI norms framework",
        ],
        sources: ["State Council National AI Development Plan", "MIIT Military-Civil Fusion Plans", "MFA Global AI Governance Initiative"],
      },
      societal_wellbeing: {
        reasoning:
          "China has genuine regulations addressing certain AI harms — algorithm-driven content addiction, deepfake fraud, and AI companion manipulation. The Humanized AI Services Regulation addresses AI companion risks. However, protections are selectively applied; surveillance AI, predictive policing, and social scoring remain unconstrained.",
        policies: [
          "Humanized AI Services Regulation (Dec 2025): Framework for AI companions",
          "Deep Synthesis (Deepfake) Provisions: Labeling and consent requirements",
          "Recommendation Algorithm Rules: Transparency for content platforms",
          "Minor Mode Requirements: Age-appropriate content restrictions",
        ],
        sources: ["CAC Deep Synthesis Provisions", "CAC Generative AI Measures", "Humanised AI Services Draft Regulation"],
      },
      state_capacity_to_govern: {
        reasoning:
          "China has high regulatory capacity with multiple coordinated agencies (CAC, MIIT, SAMR, NDRC) and fast rule-making cycles. The ability to rapidly draft, consult, and implement AI-specific regulations is demonstrated by multiple frameworks enacted in 2023–2025. State ownership of key AI developers also enables compliance by design.",
        policies: [
          "CAC: Primary AI content governance authority",
          "MIIT: AI industry development and technical standards",
          "NDRC: AI investment coordination and strategic planning",
          "SAMR: Algorithm and platform governance enforcement",
        ],
        sources: ["CAC Organisational Mandate", "MIIT AI Standards Plan", "State Council AI Governance Coordination Mechanism"],
      },
    },
  },
  {
    id: "india",
    name: "India",
    flag: "🇮🇳",
    color: "#10B981",
    scores: {
      transparency_accountability: 5,
      promotion_innovation: 8,
      geopolitical_considerations: 7,
      societal_wellbeing: 6,
      state_capacity_to_govern: 5,
    },
    // 2024: IndiaAI Mission announced March 2024 but not yet operational; AISI not yet established
    scores2024: {
      transparency_accountability: 4,
      promotion_innovation: 6,
      geopolitical_considerations: 5,
      societal_wellbeing: 5,
      state_capacity_to_govern: 3,
    },
    axes: {
      transparency_accountability: {
        reasoning:
          "India's approach relies on voluntary disclosures and sector-specific guidelines rather than mandatory transparency requirements. The AI Governance Group (AIGG) has issued risk-based principles but these are non-binding. The AISI provides monitoring capacity but remains nascent. Sectoral regulators (RBI, ICMR) have issued advisory frameworks.",
        policies: [
          "AI Governance Guidelines (AIGG): Voluntary risk-based principles",
          "AI Safety Institute (AISI): Real-time monitoring and testing capacity",
          "Sectoral Guidelines: ICMR (healthcare), RBI (finance), CDSCO (medical devices)",
          "Digital Personal Data Protection Act: Data protection with AI implications",
        ],
        sources: ["MeitY AI Governance Group Reports", "AISI India Work Programme", "ICMR AI in Health Guidelines"],
      },
      promotion_innovation: {
        reasoning:
          "The IndiaAI Mission with $1.2B+ in funding signals serious government commitment. Compute subsidies, GPU cluster access for priority use cases, and data centre tax holidays aim to build domestic AI capacity. The focus on agriculture, healthcare, and education reflects a public-good orientation in innovation support.",
        policies: [
          "IndiaAI Mission: $1.2B+ for models, datasets, compute, and education",
          "GPU Cluster Subsidies: Empanelled vendor compute for priority applications",
          "Data Centre Tax Holidays: 20-year exemptions for domestic capacity",
          "Priority Use Cases: Agriculture, healthcare, education focus",
        ],
        sources: ["MeitY IndiaAI Mission Documents", "DPIIT Data Centre Policy", "IndiaAI Portal"],
      },
      geopolitical_considerations: {
        reasoning:
          "India is strategically positioning itself as a non-aligned AI power. Participation in Pax Silica (trusted semiconductor supply chains) and bilateral AI cooperation with the US, EU, and Japan reflects this hedging strategy. India's leadership in AI diplomacy through global south outreach and multilateral forums is growing.",
        policies: [
          "Pax Silica: Trusted semiconductor supply chain participation",
          "US-India Initiative on Critical and Emerging Technology (iCET)",
          "India-EU Trade and Technology Council AI workstream",
          "IndiaAI Mission international collaboration component",
        ],
        sources: ["MEA Technology Diplomacy Reports", "iCET Joint Statement", "India-EU TTC Communiqué"],
      },
      societal_wellbeing: {
        reasoning:
          "India's AI policy shows awareness of societal risks but enforcement mechanisms are weak. The self-regulatory, voluntary approach means high-risk AI deployments in sensitive sectors may lack adequate safeguards. The Digital Personal Data Protection Act provides some baseline, but AI-specific protections for vulnerable populations remain underdeveloped.",
        policies: [
          "Digital Personal Data Protection Act: Consent and purpose limitation",
          "AIGG Risk-Based Principles: Fairness, safety, accountability (voluntary)",
          "AISI Safety Testing: Pre-deployment evaluation capacity building",
          "Telecom and healthcare sectoral guidelines for AI use",
        ],
        sources: ["DPDP Act 2023", "MeitY AI Governance Group Framework", "TRAI AI Recommendations"],
      },
      state_capacity_to_govern: {
        reasoning:
          "India is building AI governance institutions but capacity remains limited. MeitY leads AI policy but lacks technical depth for complex AI evaluation. AISI is being established but is early-stage. The fragmented sectoral approach means no single authority has comprehensive AI oversight. Skilled AI governance professionals are scarce.",
        policies: [
          "MeitY: Primary AI policy ministry",
          "AI Safety Institute (AISI): Testing and standards (nascent)",
          "AI Governance Group (AIGG): Cross-ministry coordination",
          "Sectoral regulators: Fragmented but domain-specific capacity",
        ],
        sources: ["MeitY Annual Report", "AISI India Establishment Notification", "NITI Aayog AI Strategy"],
      },
    },
  },
];
