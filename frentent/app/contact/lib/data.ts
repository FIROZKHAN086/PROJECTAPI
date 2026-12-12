export interface ContactTopic {
  id: string;
  title: string;
  description: string;
  badge: string;
}

export const contactTopics: ContactTopic[] = [
  {
    id: "general",
    title: "General Inquiry",
    description: "Questions about features, pricing, or getting started with ProjectAPI.",
    badge: "Support",
  },
  {
    id: "api",
    title: "API & Technical Support",
    description: "Help with API keys, endpoints, rate limits, or integration issues.",
    badge: "Engineering",
  },
  {
    id: "security",
    title: "Security & Vulnerability",
    description: "Report security concerns, vulnerabilities, or data privacy questions.",
    badge: "Priority",
  },
  {
    id: "enterprise",
    title: "Enterprise & Custom Plans",
    description: "Talk to our sales team about custom infrastructure, SSO, and SLAs.",
    badge: "Sales",
  },
];
