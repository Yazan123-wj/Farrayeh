import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";
import { HeroParallaxMedia } from "@/components/sections/HeroParallaxMedia";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import type { HeroContent } from "@/content/types";

interface HeroProps {
  content: HeroContent;
}

/** Homepage hero — the office film fills the screen behind white copy. */
export function Hero({ content }: HeroProps) {
  return (
    <section
      className="relative isolate flex min-h-[calc(100svh-4.75rem)] items-end overflow-hidden bg-ink py-14 text-white md:py-20"
      title={content.image.label}
    >
      <div className="absolute inset-0 -z-10">
        <HeroParallaxMedia
          asset={content.image}
          poster="/images/entrance.webp"
          background
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/50 to-ink/25"
          aria-hidden
        />
      </div>

      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_0.85fr] lg:gap-16 xl:gap-20">
          <Reveal>
            <p className="mb-5 text-[16px] font-medium uppercase tracking-[0.22em] md:mb-6">
              {content.eyebrow}
            </p>
            <h1 className="font-display whitespace-pre-line text-[2.75rem] leading-[1.08] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-[4.35rem] lg:leading-[1.05]">
              <TwoToneTitle text={content.headline} onDark />
            </h1>
          </Reveal>

          <div className="max-w-md lg:ml-auto">
            <Reveal delay={0.1}>
              <p className="text-[15px] leading-[1.7] text-white/85 md:text-base md:leading-[1.75]">
                {content.description}
              </p>
            </Reveal>
            <div className="mt-7" id="quote">
              <Button
                href={content.cta.href}
                variant="dark"
                size="md"
                className="px-7 py-3.5 text-[14px]"
              >
                {content.cta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
