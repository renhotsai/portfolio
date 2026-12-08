export interface AiLabItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  /** Steps of the pipeline, shown as a flow when there is no screenshot. */
  flow?: string[];
  tools: string[];
  /** Public claude.ai artifact link. */
  url: string;
  ctaLabel: string;
  imageUrl?: string;
  /** Intrinsic size of imageUrl, so a portrait screenshot keeps its shape. */
  imageSize?: { width: number; height: number };
  featured?: boolean;
}

export const aiLabItems: AiLabItem[] = [
  {
    id: "mailroom",
    title: "Mailroom",
    tagline: "An AI agent that clears my inbox every evening, and never clicks a link.",
    description:
      "Mailroom runs every day at 18:10 Toronto time. A Claude agent reads the new mail in my Gmail inbox, sorts each message into a category, moves the noise to the trash, summarizes newsletters into Notion, and holds anything that looks suspicious for me to review. The live dashboard shows only counts, categories and run status, never the contents of an email.",
    highlights: [
      "Scheduled agent run, once a day, with no manual step",
      "Sorts mail into newsletters, promotions, bank alerts, receipts, job alerts and notices",
      "Trashed mail stays recoverable for 30 days",
      "Newsletters digested into Notion instead of read one by one",
      "Suspicious messages flagged and held, and links are never opened",
      "Public dashboard: 30-day volume, run status and recent runs",
    ],
    flow: ["Gmail inbox", "Claude agent", "Trash · Notion · Review"],
    tools: ["Claude", "Gmail", "Notion", "Scheduled agent"],
    url: "https://claude.ai/artifact/QDNbm4mjYS2CdThR5pDYHK",
    ctaLabel: "View live dashboard",
    imageUrl: "/Images/mailroom-0.png",
    imageSize: { width: 780, height: 1345 },
    featured: true,
  },
];
