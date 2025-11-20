export const siteContent = {
  company: {
    name: "Rawdah Labs",
    tagline: "Securing Saudi Arabia's Critical Infrastructure",
    description:
      "Industrial cybersecurity solutions built in the Kingdom for critical infrastructure protection.",
    location: "Riyadh, Saudi Arabia",
    email: "ali@rawdahlabs.com",
    phone: "+966 55 288 2726",
  },
  hero: {
    title: "Securing Saudi Arabia's Critical Infrastructure",
    subtitle:
      "Built in the Kingdom, trusted by industry leaders to protect the systems that power our nation's future.",
  },
  platform: {
    title: "The Rawdah Platform",
    subtitle: "Purpose-Built for Industrial Environments",
    description:
      "Comprehensive OT/ICS cybersecurity solutions designed specifically for Saudi Arabia and the MENA region.",
  },
  about: {
    mission: "Securing Saudi Arabia's Future",
    story:
      "Rawdah Labs was founded with a singular mission: to protect Saudi Arabia's critical infrastructure from cyber threats. Based in Riyadh, our team combines global best practices with deep understanding of regional challenges.",
    commitment:
      "We are proud to support the Kingdom's Vision 2030 by securing the industrial systems that power our nation's future.",
  },
} as const;

export const platformCapabilities = [
  {
    id: "asset-visibility",
    title: "Asset Visibility",
    description:
      "Complete visibility into OT/ICS assets across your industrial environment with automated discovery and inventory management.",
  },
  {
    id: "threat-detection",
    title: "Threat Detection",
    description:
      "Real-time monitoring and detection of security threats and process anomalies with advanced analytics.",
  },
  {
    id: "intelligence-analytics",
    title: "Intelligence & Analytics",
    description:
      "Comprehensive threat intelligence tailored to regional threats with actionable insights and reporting.",
  },
  {
    id: "response-services",
    title: "Response Services",
    description:
      "Expert incident response and 24/7 SOC services with local presence and Arabic language support.",
  },
] as const;

export const industries = [
  {
    id: "oil-gas",
    name: "Oil & Gas",
    description:
      "Protect upstream, midstream, and downstream operations from cyber threats.",
  },
  {
    id: "electric-utilities",
    name: "Electric Utilities",
    description:
      "Secure power generation, transmission, and distribution networks.",
  },
  {
    id: "water-systems",
    name: "Water Systems",
    description:
      "Safeguard water and wastewater treatment facilities and distribution networks.",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    description:
      "Protect production lines, SCADA systems, and automation infrastructure.",
  },
  {
    id: "government-defense",
    name: "Government & Defense",
    description:
      "Secure critical government and defense infrastructure with advanced protection.",
  },
  {
    id: "transportation",
    name: "Transportation",
    description:
      "Protect transportation systems, logistics, and critical infrastructure.",
  },
] as const;

export const whyRawdahLabs = [
  "Local presence with global expertise",
  "Arabic and English support",
  "Vision 2030 compliant solutions",
  "24/7 Saudi-based Security Operations Center",
  "Trained on regional threat landscape",
  "Deep understanding of local compliance requirements",
] as const;

export const stats = [
  {
    label: "Vision 2030",
    value: "Aligned Partner",
    description: "Supporting the Kingdom's digital transformation",
  },
  {
    label: "Active Threats",
    value: "Monitored 24/7",
    description: "Round-the-clock protection for your assets",
  },
  {
    label: "Industries",
    value: "Protected",
    description: "Comprehensive coverage across critical sectors",
  },
] as const;

export type Industry = (typeof industries)[number];
export type Capability = (typeof platformCapabilities)[number];
