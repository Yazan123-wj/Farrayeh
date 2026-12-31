import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FormPageSection } from "@/components/sections/FormPageSection";
import { InternshipForm } from "@/components/sections/InternshipForm";
import { getInternshipsContent } from "@/content/internships";

export const metadata: Metadata = {
  title: "Internships — Farrayeh Law",
  description:
    "Apply for an internship at Farrayeh Law. Tell us about your studies and attach your CV.",
};

export default async function InternshipsPage() {
  const { nav, hero, form, footer } = await getInternshipsContent();

  return (
    <>
      <Navbar content={nav} />
      <main>
        <FormPageSection hero={hero} reverse>
          <InternshipForm content={form} />
        </FormPageSection>
      </main>
      <Footer content={footer} />
    </>
  );
}
