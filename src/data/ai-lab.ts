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
  {
    id: "job-search-pipeline",
    title: "Job Search Pipeline",
    tagline: "Scheduled AI agents that find, score and tailor applications for my job search.",
    description:
      "Every morning and evening (Toronto time), a Claude agent scans new postings and job-alert emails, scores each role against my background with a weighted A to G rubric, and checks for fake or stale listings. Roles that score 4.0 out of 5 or higher get a resume and cover letter tailored to that posting. The public board is a read-only, live copy of the real pipeline: notes, documents and finished applications stay private.",
    highlights: [
      "Runs twice a day on a schedule, with no manual step",
      "Weighted match score out of 5, only 4.0 and up makes the board",
      "Tailored resume and cover letter for each strong match, with ATS keyword rate",
      "Each role moves along a track: matched, applied, screen, interview, offer",
      "Public board syncs from the private tracker after every run",
    ],
    tools: ["Claude", "Scheduled agents", "Artifacts", "Job board connectors"],
    url: "https://claude.ai/artifact/66JfLgZawfUAfKqpK8SqBE",
    ctaLabel: "View live board",
    imageUrl: "/Images/job-pipeline-0.png",
    imageSize: { width: 780, height: 1344 },
    featured: true,
  },
];
