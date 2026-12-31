import { siteFooter, siteNav } from "./site";
import type { InternshipsPageContent } from "./types";

/**
 * Typed Internships page content.
 */
export async function getInternshipsContent(): Promise<InternshipsPageContent> {
  return internshipsContent;
}

const internshipsContent: InternshipsPageContent = {
  nav: siteNav,

  hero: {
    label: "Internships",
    title: "Apply for *an internship*",
    description:
      "Tell us about your studies and the area of law that interests you, and attach your CV.",
    image: {
      label: "Internships — statue of a person reading",
      src: "/images/statue-reader.webp",
      alt: "Bronze statue of a person reading a book at Farrayeh Law",
      width: 668,
      height: 1002,
    },
  },

  form: {
    submitLabel: "Send application",
    successMessage: "Thank you — we’ll get back to you shortly.",
    fields: {
      firstName: { label: "First name (required)", placeholder: "Your first name" },
      lastName: { label: "Last name (required)", placeholder: "Your last name" },
      phone: { label: "Phone number (required)", placeholder: "Your phone number" },
      email: { label: "Email address (required)", placeholder: "Your email address" },
      university: { label: "University (required)", placeholder: "Your university" },
      major: { label: "Field of study (required)", placeholder: "e.g. Law" },
      year: { label: "Year of study or graduation year", placeholder: "e.g. Third year" },
      startDate: { label: "Preferred start date", placeholder: "" },
      area: { label: "Area of interest", placeholder: "Any area" },
      cv: { label: "CV (required, PDF or Word)", placeholder: "" },
      message: { label: "Why do you want to join us?", placeholder: "Tell us briefly about yourself" },
    },
    /** Same six services as the Services page */
    areas: [
      "Corporate Law",
      "Litigation & Disputes",
      "Family Matters",
      "Contracts & Drafting",
      "Real Estate",
      "Legal Consultations",
    ],
  },

  footer: siteFooter,
};
