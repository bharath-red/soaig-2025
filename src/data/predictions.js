export const PAST_PREDICTIONS = [
  {
    id: "p1",
    text: "Compute thresholds for enforcing regulations will no longer be relevant. The effectiveness of these thresholds might be challenged as a measure of capability as inference computing begins to scale and smaller models become more efficient. The US and EU have 10^26 and 10^25 flops as training compute thresholds for enforcing certain regulations.",
    outcome: "partial",
    confidence: "High",
    region: "Global",
    reasoning:
      "This prediction has proven partially accurate. In the US, the revocation of Executive Order 14110 eliminated the disclosure requirements for large models (those trained using >10^26 FLOPs). The EU AI Act retains the 10^25 flops threshold to identify models with systemic risks. However, the Act also incorporates supplemental criteria for classifying models with systemic risks, such as capability evaluations, user base size, scalability, and access to tools.",
  },
  {
    id: "p2",
    text: "Investments in sovereign cloud infrastructure will increase, driven by geopolitical considerations.",
    outcome: "correct",
    confidence: "High",
    region: "Global",
    reasoning:
      "This prediction has proven accurate, as seen by a global trend of aggressive, state-supported investment in AI infrastructure. In the EU, the state is investing in sovereign AI factories. China is expanding its data centre capacity through access to subsidised power and land. The US has focussed on fast tracking environmental clearances and building out power infrastructure. Indian efforts include 20+ year tax holidays for data centres and subsidising compute access for priority sectors.",
  },
  {
    id: "p3",
    text: "Open-source and open-weight models will continue to be pushed by China and EU as a pathway to strategic autonomy and technology leadership. DeepSeek and Mistral will remain open-weight or open-source.",
    outcome: "correct",
    confidence: "High",
    region: "China, EU",
    reasoning:
      "This prediction has proven accurate. Open weight models are seen as a battlefield for global AI influence. The United States and China have identified dominating the open weight model ecosystem as a priority. The EU and India also champion open models as a pathway to strategic autonomy. Most of the leading open weight models are released by Chinese labs.",
  },
  {
    id: "p4",
    text: "The compute capacity created under the IndiaAI mission aimed towards incentivising startups and building indigenous models will be underutilised. This is due to lack of demand that meets the criteria to qualify for the subsidies as well as due to friction in the bureaucratic process involved.",
    outcome: "incorrect",
    confidence: "High",
    region: "India",
    reasoning:
      "This prediction has not proven accurate. The GPUs offered via empanelled vendors has scaled up to 38,000 and is growing. Over ₹1,200 crores has been allocated under the compute mission, to over 300 users, with most of it going towards training indigenous models. While the process to apply for compute via this portal is likely to involve friction, there seems to be sufficient demand from model developers. This is on par for the budget allocated for this pillar over five years.",
  },
  {
    id: "p5",
    text: "AI governance regulations at the state level will continue to prioritise innovation over encouraging transparency, accountability, and societal well-being. In other words geopolitical considerations will trump protection of individual rights as a governance priority.",
    outcome: "correct",
    confidence: "Moderate",
    region: "Global",
    reasoning:
      "This trend seems to hold true. Sovereignty across the AI value chain is an important governance priority and most regions have opted for a light touch regulatory approach. The EU AI Act which had a focus on safety and accountability has also seen pushback from industry and some member states, resulting in simplification efforts under the Digital Omnibus for AI.",
  },
  {
    id: "p6",
    text: "US chip restrictions on China will not escalate further. This is because DeepSeek makes owning newer chips less relevant.",
    outcome: "partial",
    confidence: "High",
    region: "US",
    reasoning:
      "This prediction turned out to be partially accurate. The situation is nuanced. Chip restrictions are at significantly lower levels than during the Biden administration. However, this is driven more by diplomatic/economic concerns than DeepSeek's technical achievements.",
  },
  {
    id: "p7",
    text: "Federal laws focused on monitoring AI safety and federal agency assessment of AIs for discrimination and bias will be made defunct or watered down significantly. By the end of the year, AI safety guardrails will be driven by private firms.",
    outcome: "correct",
    confidence: "Moderate",
    region: "US",
    reasoning:
      "This prediction turned out to be accurate. The Trump Administration has revoked Biden's EO 14110 which mandated AI safety monitoring, eliminated federal agency assessments for discrimination and bias, NIST AI RMF being revised to remove bias mitigation guidance, and the OMB guidance on \"Preventing Woke AI\". AI safety is now primarily driven by private company initiatives and state-level regulations (though under federal challenge).",
  },
  {
    id: "p8",
    text: "EU's comprehensive regulatory framework, including penalties for non-compliance, would result in a few companies not releasing their AI models/features in the EU. This might lead to a milder enforcement of the regulations. As per the declared timeline, rules on notified bodies, general purpose AI models, governance, confidentiality, and penalties start to apply from August 2025.",
    outcome: "correct",
    confidence: "Moderate",
    region: "EU",
    reasoning:
      "This prediction has proved to be accurate. Apple and Meta have restricted the launch of key AI features/models in the European Union, citing regulatory uncertainties. Over 40 of Europe's most influential companies wrote an open letter asking for a pause or delay of the EU AI Act's most stringent requirements. The Digital Omnibus on AI is proposed to simplify and ease compliance under the AI Act.",
  },
  {
    id: "p9",
    text: "The US Diffusion Framework will not stop state-of-the-art AI models coming out of China, at least not in the next year. This is because DeepSeek makes owning newer chips less relevant, and China has built up an overcapacity of data centres over the past few years.",
    outcome: "partial",
    confidence: "",
    region: "Global",
    reasoning:
      "This prediction is partially accurate. The US Diffusion Framework itself was repealed, in favour of other restrictions on the most advanced AI chips. Chinese AI labs have adapted through a mix of algorithmic or efficiency innovations, bypassing restrictions to access chips but have pivoted to open weight models. All frontier models are developed by US labs.",
  },
  {
    id: "p10",
    text: "Regulatory focus will be on protecting the information ecosystem from content deemed harmful for the government or Indian society.",
    outcome: "correct",
    confidence: "",
    region: "India",
    reasoning:
      "This prediction has held true. The IT Rules Amendment on synthetically generated information, announced in 2025, is a move aimed at minimising the impact of misleading information generated using computer resources.",
  },
  {
    id: "p11",
    text: "Governance of AI within companies will become a bigger requirement as governments firm up on their positions regarding AI. 'Chief Responsible AI Officer' will be a new role at companies seeking to deploy AI solutions at scale, whose duty it will be to ensure AI is deployed in a manner that will, at the very least, protect them from litigation.",
    outcome: "partial",
    confidence: "",
    region: "Global",
    reasoning:
      "This has proven partially accurate. Due to global AI innovation race, regulation is tentative and lags behind innovation. Most countries have preferred self regulation and voluntary disclosures, reserving strict mandates only for a narrow sliver of high-risk use cases. The friction between speed-to-market and safety often ends up with safety being a lower priority. The Chief Responsible AI Officer role has not become very popular. The expectations of the Chief Data Officer has expanded to ensure regulatory compliance and adherence to organisations governance principles.",
  },
];

export const FUTURE_PREDICTIONS = [
  {
    id: "f1",
    text: "Indications of an AI bubble will manifest more at the model layer rather than at the application layer. The model layer will face a profitability crisis, while the application layer will see increased action leading to further investments in inference optimised data centres.",
    confidence: "High",
    region: "Global",
    rationale: "",
  },
  {
    id: "f2",
    text: "Frontier models will face a profitability crisis leading to some of them relaxing the guardrails in a bid to capture market share. This could take the form of attracting users seeking non-neutral political discourse or NSFW content, leading to regulatory pushback.",
    confidence: "High",
    region: "Global",
    rationale: "",
  },
  {
    id: "f3",
    text: "AI diffusion will lead to restructuring of the workforce in high exposure sectors such as customer service, administration and entry-level IT services. There will be increased calls for AI impacted hiring and firing to remain transparent, fair and accountable.",
    confidence: "High",
    region: "Global",
    rationale: "",
  },
  {
    id: "f4",
    text: "Major federal-state legal battles will define AI governance, and it will converge towards light touch federal regulations.",
    confidence: "High",
    region: "US",
    rationale:
      "The December 2025 Executive Order 14365 will trigger extensive litigation, with multiple states (likely including California, Colorado, New York) filing suit challenging federal overreach. Constitutional questions on Tenth Amendment, Commerce Clause, and federal preemption mean preliminary injunctions are likely to be sought to block federal enforcement actions.",
  },
  {
    id: "f5",
    text: "Genesis Mission will deliver early demonstrable results.",
    confidence: "High",
    region: "US",
    rationale:
      "The Mission is building on existing DOE infrastructure (not starting from scratch); it has a clear leadership and accountability structure; industry partnerships already secured (24 initial MOUs); and specific 270-day and 1-year milestones are set out in the Executive Order.",
  },
  {
    id: "f6",
    text: "There will be continued pressure to weaken or dilute some of the provisions of the AI Act from companies and some member states as discussion on the Digital Omnibus for AI progresses.",
    confidence: "High",
    region: "EU",
    rationale: "",
  },
  {
    id: "f7",
    text: "Chinese AI labs will continue to dominate leaderboards for open weight AI models. Due to concerns about data sovereignty with Chinese models, open weight will be a pathway to gain wider usage.",
    confidence: "High",
    region: "China",
    rationale: "",
  },
  {
    id: "f8",
    text: "Following the tax holidays on data centres, foreign companies will set up Indian data centres that serve global clients.",
    confidence: "High",
    region: "India",
    rationale: "",
  },
  {
    id: "f9",
    text: "Applications and Indic language models continue to be financed and built but downstream adoption will be low.",
    confidence: "High",
    region: "India",
    rationale: "",
  },
  {
    id: "f10",
    text: "Integration of advertisements in generative AI outputs enables hyper-personalisation at scale. This is likely to lead to governance measures focused on algorithmic transparency and conspicuous disclosures of ad content.",
    confidence: "Moderate",
    region: "Global",
    rationale: "",
  },
  {
    id: "f11",
    text: "Policy will continue to balance the need for strategic autonomy with the short term goal of being globally competitive.",
    confidence: "Moderate",
    region: "China",
    rationale:
      "This is visible in banning advanced US AI chips but creating strategic exemptions for some of its largest companies such as Alibaba, Tencent, and ByteDance.",
  },
  {
    id: "f12",
    text: "An expansion of the regulatory oversight on consumer AI, specifically controls on human-like chatbots, will intensify.",
    confidence: "Moderate",
    region: "China",
    rationale: "",
  },
  {
    id: "f13",
    text: "A state-led AI safety framework, focused on advanced application risks, will be formalised spanning the entire AI deployment lifecycle.",
    confidence: "Moderate",
    region: "China",
    rationale: "",
  },
  {
    id: "f14",
    text: "Improvements in initiatives for data digitisation, collection, curation, and annotation will materialise.",
    confidence: "Moderate",
    region: "India",
    rationale:
      "The availability of Indian data for AI training and fine-tuning is currently a bottleneck for deploying AI, making progress on this front a governance and industrial priority.",
  },
  {
    id: "f15",
    text: "FTC enforcement of the TAKE IT DOWN Act will be inconsistent.",
    confidence: "Low",
    region: "US",
    rationale:
      "FTC capacity is weakened by Commissioner terminations, industry pushback on compliance costs, and potential litigation over enforcement discretion.",
  },
];
