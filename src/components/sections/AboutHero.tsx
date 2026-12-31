import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import type { HeroContent } from "@/content/types";

/** About hero — full-height photo on the left, copy on the right. */
export function AboutHero({ content }: { content: HeroContent }) {
  return (
    <section className="grid bg-paper lg:min-h-[calc(100svh-4.75rem)] lg:grid-cols-2">
      <div
        className="relative h-[55svh] overflow-hidden lg:h-auto"
        title={content.image.label}
      >
        <Image
          src={content.image.src}
          alt={content.image.alt}
          fill
          preload
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center px-12 py-16 sm:px-16 md:px-20 lg:py-20 lg:pr-28">
        <Reveal>
          <p className="mb-5 text-[16px] font-medium uppercase tracking-[0.22em] text-accent md:mb-6">
            {content.eyebrow}
          </p>
          <h1 className="font-display text-[2.5rem] leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl xl:text-[3.75rem]">
            <TwoToneTitle text={content.headline} />
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-muted md:text-base md:leading-[1.75]">
            {content.description}
          </p>
        </Reveal>
        <div className="mt-8" id="quote">
          <Button
            href={content.cta.href}
            variant="dark"
            className="px-7 py-3.5 text-[14px]"
          >
            {content.cta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
