import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/animations/Reveal";
import { StatCounter } from "@/components/animations/StatCounter";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import { CornerFrame } from "@/components/ui/CornerFrame";
import type { StatisticContent } from "@/content/types";

interface StatisticProps {
  content: StatisticContent;
}

/** Statistic — grey background, raised figures, line between text and image. */
export function Statistic({ content }: StatisticProps) {
  return (
    <section
      className="bg-card py-16 md:py-24"
      aria-labelledby="statistic-heading"
    >
      {/* Same horizontal gutters as nav / hero text */}
      <div className="px-12 sm:px-16 md:px-20 lg:px-28">
        <div className="grid lg:min-h-[min(calc(100svh-14rem),760px)] items-stretch gap-10 lg:grid-cols-[1fr_1px_1fr] lg:gap-12 xl:gap-16">
          {/* Left — copy */}
          <div className="flex flex-col justify-center">
            <div>
              <Reveal>
                <SectionLabel className="mb-5 md:mb-6">
                  {content.label}
                </SectionLabel>
                <h2
                  id="statistic-heading"
                  className="font-display max-w-xl text-3xl leading-[1.12] tracking-[-0.02em] text-ink md:text-4xl lg:text-[2.85rem] xl:text-[3.15rem]"
                >
                  <TwoToneTitle text={content.title} />
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-muted md:mt-6 md:max-w-lg md:text-base md:leading-[1.75]">
                  {content.description}
                </p>
              </Reveal>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 md:mt-12 md:gap-6">
              {content.metrics.map((metric, i) => (
                <Reveal
                  key={metric.id}
                  delay={0.12 + i * 0.08}
                  className="bg-white p-5 shadow-soft md:p-8"
                >
                  <p className="text-sm text-muted md:text-[15px]">
                    {metric.label}
                  </p>
                  <p className="font-display mt-2 text-4xl leading-none tracking-tight text-ink md:text-5xl lg:text-[3.5rem]">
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
          </div>

          {/* Dividing line between text and image */}
          <Reveal variant="clip" className="hidden bg-ink/40 lg:block">
            <span className="block h-full" aria-hidden />
          </Reveal>

          {/* Right — image fills cell, right edge = page margin, 0 space around */}
          <Reveal className="relative isolate min-h-[420px] w-full shadow-soft lg:min-h-full">
            <ParallaxImage
              asset={content.image}
              className="absolute inset-0"
              curtain={false}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <CornerFrame />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
