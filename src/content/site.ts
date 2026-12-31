import type { FooterContent, SiteNav } from "./types";

/** Navigation and footer shared by every page. */
const explore = {
  title: "Explore",
  links: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Attorney", href: "/attorney" },
  ],
};

const resources = {
  title: "Resources",
  links: [
    { label: "Blog", href: "/blog" },
    { label: "Book a consultation", href: "/book-consultation" },
  ],
};

const logo = { primary: "Farrayeh", secondary: "Law" };

export const siteNav: SiteNav = {
  logo,
  menuLabel: "Menu",
  cta: { label: "Internships", href: "/internships" },
  groups: [
    explore,
    {
      ...resources,
      links: [
        ...resources.links,
        { label: "Internships", href: "/internships" },
      ],
    },
  ],
  featuredImage: {
    label: "Menu — Farrayeh Law office lounge",
    src: "/images/lounge.webp",
    alt: "Modern lounge seating inside the Farrayeh Law office",
    width: 681,
    height: 1024,
  },
};

export const siteFooter: FooterContent = {
  logo,
  tagline:
    "Innovative strategies paired with outstanding service. Our expertise and talent are tailored to meet your evolving needs.",
  copyright: "Copyright © 2025",
  wordmark: "Farrayeh law firm",
  columns: [
    explore,
    resources,
    { title: "Contact", links: [{ label: "Contact", href: "/contact" }] },
  ],
};
