import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CheckIcon } from "@/components/ui/CheckIcon";
import { Reveal } from "@/components/animations/Reveal";
import { ParallaxImage } from "@/components/animations/ParallaxImage";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import { CornerFrame } from "@/components/ui/CornerFrame";
import type { TrustContent } from "@/content/types";

/** About "Why us" — stacked rows on the left, photo on the right. */
export function AboutValues({ content }: { content: TrustContent }) {
  return (
    <section
      id="why"
      className="bg-card py-16 md:py-24 lg:py-28"
      aria-labelledby="about-values-heading"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div className="flex flex-col justify-center">
            <Reveal>
              <SectionLabel className="text-accent-hover">
                {content.label}
              </SectionLabel>
              <h2
                id="about-values-heading"
                className="font-display text-4xl leading-[1.1] tracking-[-0.02em] text-ink md:text-5xl lg:text-[3.35rem]"
              >
                <TwoToneTitle text={content.title} />
              </h2>
              <p className="mt-5 max-w-lg text-[15px] leading-[1.7] text-muted md:text-base md:leading-[1.75]">
                {content.description}
              </p>
            </Reveal>

            <ul className="mt-10 space-y-5">
              {content.features.map((feature, i) => (
                <Reveal
                  key={feature.id}
                  as="li"
                  delay={i * 0.1}
                  className="flex gap-5 bg-white p-6 shadow-soft md:p-8"
                >
                  <CheckIcon className="mt-0.5" />
                  <div>
                    <h3 className="text-base font-semibold text-ink md:text-lg">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted md:text-[15px]">
                      {feature.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className="relative isolate h-[420px] shadow-soft lg:h-[600px]">
            <ParallaxImage
              asset={content.image}
              className="absolute inset-0"
              curtain={false}
              sizes="(max-width: 1024px) 100vw, 38vw"
            />
            <CornerFrame />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
