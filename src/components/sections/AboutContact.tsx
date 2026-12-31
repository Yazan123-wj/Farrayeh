import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/animations/Reveal";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import { CornerFrame } from "@/components/ui/CornerFrame";
import type { CtaContent } from "@/content/types";

/** About closing block — copy and photo side by side, inside the margins. */
export function AboutContact({ content }: { content: CtaContent }) {
  return (
    <section
      id="contact"
      className="bg-paper py-16 md:py-24 lg:py-28"
      aria-labelledby="about-cta-heading"
    >
      <Container>
        <Reveal className="grid bg-white shadow-soft lg:grid-cols-2">
          <div className="flex flex-col items-start justify-center p-8 sm:p-12 lg:p-16">
            <LogoMark className="mb-8 h-14 w-auto" />
            <h2
              id="about-cta-heading"
              className="font-display text-3xl tracking-tight text-ink md:text-4xl lg:text-[2.75rem]"
            >
              <TwoToneTitle text={content.title} />
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted md:text-base">
              {content.description}
            </p>
            <div className="mt-8">
              <Button href={content.cta.href} variant="dark" reveal={false}>
                {content.cta.label}
              </Button>
            </div>
          </div>
          <div
            className="relative isolate min-h-[320px] lg:min-h-[500px]"
            title={content.image.label}
          >
            <Image
              src={content.image.src}
              alt={content.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <CornerFrame />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
