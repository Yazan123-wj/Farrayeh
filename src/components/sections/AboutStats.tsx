import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { StatCounter } from "@/components/animations/StatCounter";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import { CornerFrame } from "@/components/ui/CornerFrame";
import type { StatisticContent } from "@/content/types";

/** About story — heading across the top, photo and four figures in one grid. */
export function AboutStats({ content }: { content: StatisticContent }) {
  return (
    <section
      className="bg-card py-16 md:py-24 lg:py-28"
      aria-labelledby="about-story-heading"
    >
      <Container>
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <SectionLabel className="text-accent-hover">
              {content.label}
            </SectionLabel>
            <h2
              id="about-story-heading"
              className="font-display text-4xl leading-[1.1] tracking-[-0.02em] text-ink md:text-5xl lg:text-[3.35rem]"
            >
              <TwoToneTitle text={content.title} />
            </h2>
          </div>
          <p className="max-w-lg text-[15px] leading-[1.7] text-muted md:text-base md:leading-[1.75]">
            {content.description}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-4 md:mt-16 md:gap-5 lg:grid-cols-4 lg:grid-rows-2">
          <Reveal className="relative isolate col-span-2 mb-4 h-[360px] shadow-soft lg:mb-0 lg:mr-6 lg:row-span-2 lg:h-[520px]">
            <ParallaxImage
              asset={content.image}
              className="absolute inset-0"
              curtain={false}
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <CornerFrame />
          </Reveal>
          {content.metrics.map((metric, i) => (
            <Reveal
              key={metric.id}
              delay={i * 0.08}
              className="flex min-h-[170px] flex-col justify-between bg-white p-5 shadow-soft md:p-7"
            >
              <p className="text-sm text-muted md:text-[15px]">
                {metric.label}
              </p>
              <p className="font-display text-4xl leading-none tracking-tight text-ink md:text-5xl lg:text-[3.5rem]">
                <StatCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                  suffixGap
                  suffixClassName="text-[0.55em] font-normal"
                />
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
