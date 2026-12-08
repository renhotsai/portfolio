import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiLabItem } from "@/data/ai-lab";

const Visual = ({ item }: { item: AiLabItem }) => {
  if (item.imageUrl && item.imageSize) {
    return (
      <div className="flex justify-center overflow-hidden rounded-lg border bg-black">
        <Image
          src={item.imageUrl}
          alt={`${item.title} screenshot`}
          width={item.imageSize.width}
          height={item.imageSize.height}
          sizes="(max-width: 640px) 100vw, 420px"
          className="h-auto max-h-[460px] w-full max-w-[420px] object-cover object-top lg:max-h-none"
        />
      </div>
    );
  }
  if (item.imageUrl) {
    return (
      <div className="relative aspect-video overflow-hidden rounded-lg border">
        <Image src={item.imageUrl} alt={`${item.title} screenshot`} fill className="object-cover object-top" />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center gap-5 rounded-lg border bg-muted/40 px-4 py-8 sm:aspect-video sm:p-6">
      <Mail className="h-9 w-9 text-primary" aria-hidden="true" />
      {item.flow && (
        <ol className="flex flex-col items-center gap-2 text-sm font-medium sm:flex-row sm:flex-wrap sm:justify-center">
          {item.flow.map((step, i) => (
            <li key={step} className="flex flex-col items-center gap-2 sm:flex-row">
              <span className="rounded-full border bg-background px-3 py-1 text-center">{step}</span>
              {i < item.flow!.length - 1 && (
                <>
                  <ArrowDown className="h-4 w-4 text-muted-foreground sm:hidden" aria-hidden="true" />
                  <ArrowRight className="hidden h-4 w-4 text-muted-foreground sm:block" aria-hidden="true" />
                </>
              )}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

const CtaButton = ({ item }: { item: AiLabItem }) => (
  <a href={item.url} target="_blank" rel="noopener noreferrer" className="block sm:inline-block">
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
  <Card className="overflow-hidden py-0">
    <div className="grid min-w-0 grid-cols-1 gap-6 p-4 sm:p-6 md:p-8 lg:grid-cols-2 lg:gap-10">
      <div className="min-w-0">
        <Visual item={item} />
      </div>
      <div className="flex min-w-0 flex-col gap-4">
        <span className="w-fit rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
          Featured
        </span>
        <h2 className="text-2xl font-bold md:text-3xl">{item.title}</h2>
        <p className="text-base text-muted-foreground md:text-lg">{item.tagline}</p>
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
