import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { ContactHero } from "@/components/sections/ContactPage";
import { BookingForm } from "@/components/sections/BookingForm";
import { getBookingContent } from "@/content/booking";

export const metadata: Metadata = {
  title: "Book a consultation — Farrayeh Law",
  description:
    "Book a consultation with Farrayeh Law. Tell us about your matter and your preferred date.",
};

export default async function BookConsultationPage() {
  const { nav, hero, form, footer } = await getBookingContent();

  return (
    <>
      <Navbar content={nav} />
      <main>
        <section className="bg-paper pb-16 pt-10 md:pb-24 md:pt-12 lg:pb-28 lg:pt-14">
          <Container>
            <ContactHero content={hero} />
            <BookingForm content={form} />
          </Container>
        </section>
      </main>
      <Footer content={footer} />
    </>
  );
}
