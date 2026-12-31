import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { CornerFrame } from "@/components/ui/CornerFrame";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TwoToneTitle } from "@/components/ui/TwoToneTitle";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";
import type { FormPageHero } from "@/content/types";

interface FormPageSectionProps {
  hero: FormPageHero;
  /** The form */
  children: ReactNode;
  /** Put the form on the left and the copy on the right */
  reverse?: boolean;
}

/** Title and photo on one side, form on the other. */
export function FormPageSection({
  hero,
  children,
  reverse = false,
}: FormPageSectionProps) {
  return (
    <section
      className="bg-card py-14 md:py-20 lg:py-24"
      aria-labelledby="form-page-heading"
    >
      <Container>
        <div
          className={cn(
            "grid gap-12 lg:gap-16 xl:gap-20",
            reverse ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]",
          )}
        >
          <div className={cn("flex flex-col", reverse && "lg:order-2")}>
            <Reveal>
              <SectionLabel>{hero.label}</SectionLabel>
              <h1
                id="form-page-heading"
                className="font-display text-[2.75rem] leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl xl:text-[3.75rem]"
              >
                <TwoToneTitle text={hero.title} />
              </h1>
              <p className="mt-6 max-w-md text-[15px] leading-[1.7] text-muted md:text-base md:leading-[1.75]">
                {hero.description}
              </p>
            </Reveal>
            <Reveal
              delay={0.1}
              className="relative isolate mt-12 hidden min-h-[380px] flex-1 lg:block"
            >
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                sizes="40vw"
                className="object-cover"
              />
              <CornerFrame />
            </Reveal>
          </div>

          <Reveal delay={0.08}>{children}</Reveal>
        </div>
      </Container>
    </section>
  );
}
