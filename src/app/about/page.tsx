import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AboutHero } from "@/components/sections/AboutHero";
import { AboutStats } from "@/components/sections/AboutStats";
import { AboutTeam } from "@/components/sections/AboutTeam";
import { AboutValues } from "@/components/sections/AboutValues";
import { AboutContact } from "@/components/sections/AboutContact";
import { getAboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: "About Us — Farrayeh Law",
  description:
    "Learn about Farrayeh — our story, our team, and why clients trust us for clear legal counsel and lasting advocacy.",
};

export default async function AboutPage() {
  const content = await getAboutContent();

  return (
    <>
      <Navbar content={content.nav} />
      <main>
        <AboutHero content={content.hero} />
        <AboutStats content={content.story} />
        <AboutTeam content={content.team} />
        <AboutValues content={content.why} />
        <AboutContact content={content.cta} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
