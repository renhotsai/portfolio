import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiLabItem } from "@/data/ai-lab";

const Visual = ({ item }: { item: AiLabItem }) => {
  if (item.imageUrl) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-lg border">
        <Image src={item.imageUrl} alt={`${item.title} screenshot`} fill className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div className="flex aspect-video flex-col items-center justify-center gap-6 rounded-lg border bg-muted/40 p-6">
      <Mail className="h-10 w-10 text-primary" aria-hidden="true" />
      {item.flow && (
        <ol className="flex flex-wrap items-center justify-center gap-2 text-sm font-medium">
          {item.flow.map((step, i) => (
            <li key={step} className="flex items-center gap-2">
              <span className="rounded-full border bg-background px-3 py-1">{step}</span>
              {i < item.flow!.length - 1 && <ArrowRight className="h-4 w-4 text-muted-foreground" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

const CtaButton = ({ item }: { item: AiLabItem }) => (
  <a href={item.url} target="_blank" rel="noopener noreferrer">
    <Button className="min-h-[44px] w-full sm:w-auto">
      {item.ctaLabel}
      <ArrowUpRight className="h-4 w-4" />
    </Button>
  </a>
);

const Tools = ({ tools }: { tools: string[] }) => (
  <div className="flex flex-wrap gap-1.5 md:gap-2">
    {tools.map((tool) => (
      <Badge key={tool} variant="secondary" className="text-xs md:text-sm">{tool}</Badge>
    ))}
  </div>
);

/** Large two-column block for the featured item. */
export const AiLabFeatured = ({ item }: { item: AiLabItem }) => (
  <Card className="overflow-hidden">
    <div className="grid gap-6 p-4 md:p-8 lg:grid-cols-2 lg:gap-10">
      <Visual item={item} />
      <div className="flex flex-col gap-4">
        <span className="w-fit rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
          Featured
        </span>
        <h2 className="text-2xl font-bold md:text-3xl">{item.title}</h2>
        <p className="text-lg text-muted-foreground">{item.tagline}</p>
        <p className="text-sm leading-relaxed md:text-base">{item.description}</p>
        <ul className="space-y-2 text-sm">
          {item.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <Tools tools={item.tools} />
        <div className="pt-2">
          <CtaButton item={item} />
        </div>
      </div>
    </div>
  </Card>
);

/** Regular grid card for the rest. */
export const AiLabCard = ({ item }: { item: AiLabItem }) => (
  <Card className="flex h-full flex-col">
    <CardHeader className="p-4 md:p-6">
      <div className="mb-3 md:mb-4">
        <Visual item={item} />
      </div>
      <CardTitle className="text-lg md:text-xl">{item.title}</CardTitle>
      <CardDescription className="text-sm md:text-base">{item.tagline}</CardDescription>
    </CardHeader>
    <CardContent className="flex-grow p-4 pt-0 md:p-6 md:pt-0">
      <Tools tools={item.tools} />
    </CardContent>
    <CardFooter className="justify-end p-4 md:p-6">
      <CtaButton item={item} />
    </CardFooter>
  </Card>
);
