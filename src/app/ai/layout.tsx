import type { Metadata } from "next";
import { SITE_TITLE_TEMPLATE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    default: "AI Lab",
    template: SITE_TITLE_TEMPLATE,
  },
  description:
    "AI Lab by Jeremy Tsai: working tools and AI agents built with Claude, including Mailroom, a daily agent that sorts and cleans up an email inbox.",
  alternates: {
    canonical: "/ai",
  },
};

export default function AiLabLayout({ children }: { children: React.ReactNode }) {
  return children;
}
