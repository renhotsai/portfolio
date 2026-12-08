import MotionWrap from "@/components/MotionWrap";
import { AiLabCard, AiLabFeatured } from "@/components/AiLabCard";
import { aiLabItems } from "@/data/ai-lab";

const AiLabPage = () => {
  const featured = aiLabItems.filter((item) => item.featured);
  const rest = aiLabItems.filter((item) => !item.featured);

  return (
    <div className="container py-6 md:py-8">
      <MotionWrap>
        <h1 className="mb-2 text-2xl font-bold md:text-3xl lg:text-4xl">AI Lab</h1>
        <p className="mb-1 text-sm font-medium uppercase tracking-wide text-primary">Built with Claude</p>
        <p className="mb-6 text-base text-muted-foreground md:mb-8 md:text-lg">
          Working tools and AI agents I built with Claude to solve real problems in my own day-to-day.
          Each one is live, and you can open it.
        </p>
      </MotionWrap>

      <div className="mb-6 space-y-6 md:mb-8">
        {featured.map((item) => (
          <MotionWrap key={item.id}>
            <AiLabFeatured item={item} />
          </MotionWrap>
        ))}
      </div>

      {rest.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {rest.map((item, index) => (
            <MotionWrap key={item.id} delay={index * 0.1}>
              <AiLabCard item={item} />
            </MotionWrap>
          ))}
        </div>
      )}
    </div>
  );
};

export default AiLabPage;
