export const platformDetailsContent = {
  hero: {
    title: "The Rawdah Platform",
    subtitle: "Complete OT/ICS Cybersecurity for Industrial Environments",
    description:
      "Comprehensive visibility, threat detection, and response capabilities designed specifically for operational technology and industrial control systems.",
  },
  features: [
    {
      id: "asset-discovery",
      title: "Asset Discovery & Inventory",
      description:
        "Automatically discover and maintain a complete inventory of all OT/ICS assets across your industrial environment. Gain real-time visibility into devices, protocols, and connections without disrupting operations.",
      details: [
        "Passive network monitoring",
        "Protocol analysis and decoding",
        "Automated asset classification",
        "Network topology mapping",
        "Change detection and alerts",
      ],
    },
    {
      id: "threat-monitoring",
      title: "Continuous Threat Monitoring",
      description:
        "Real-time detection of security threats, anomalies, and suspicious activities across your OT environment. Advanced analytics identify both known and unknown threats before they impact operations.",
      details: [
        "Behavioral analysis",
        "Anomaly detection",
        "Protocol violation detection",
        "Malware identification",
        "Insider threat detection",
      ],
    },
    {
      id: "threat-intelligence",
      title: "Regional Threat Intelligence",
      description:
        "Access curated threat intelligence specific to Saudi Arabia and the MENA region. Stay ahead of emerging threats with insights from our security research team and regional partnerships.",
      details: [
        "MENA-specific threat feeds",
        "Industry-specific intelligence",
        "Indicators of Compromise (IOCs)",
        "Threat actor tracking",
        "Vulnerability assessments",
      ],
    },
    {
      id: "incident-response",
      title: "Incident Response & Remediation",
      description:
        "Rapid response capabilities with 24/7 Saudi-based Security Operations Center. Expert guidance and support to contain, investigate, and remediate security incidents.",
      details: [
        "24/7 SOC monitoring",
        "Incident investigation",
        "Forensic analysis",
        "Remediation guidance",
        "Post-incident reporting",
      ],
    },
    {
      id: "compliance",
      title: "Compliance & Reporting",
      description:
        "Meet Saudi and international compliance requirements with comprehensive reporting and audit trails. Automated compliance checks and documentation for regulatory frameworks.",
      details: [
        "CITC compliance reporting",
        "NCA framework alignment",
        "Custom compliance templates",
        "Audit trail maintenance",
        "Executive dashboards",
      ],
    },
  ],
  deployment: {
    title: "Flexible Deployment Options",
    options: [
      {
        name: "On-Premises",
        description:
          "Deploy within your facilities for complete data sovereignty and control.",
      },
      {
        name: "Cloud-Based",
        description:
          "Leverage cloud infrastructure for scalability and reduced maintenance.",
      },
      {
        name: "Hybrid",
        description:
          "Combine on-premises sensors with cloud-based management and analytics.",
      },
    ],
  },
} as const;
