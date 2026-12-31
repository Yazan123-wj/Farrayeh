import { siteFooter, siteNav } from "./site";
import type { BookingPageContent } from "./types";

/**
 * Typed Book a consultation page content.
 */
export async function getBookingContent(): Promise<BookingPageContent> {
  return bookingContent;
}

const bookingContent: BookingPageContent = {
  nav: siteNav,

  hero: {
    label: "Consultation",
    title: "Book *a consultation*",
    description:
      "Tell us about your matter. We’ll respond with clear next steps and how we can help.",
    image: {
      label: "Book a consultation — Farrayeh Law office",
      src: "/images/security-room.webp",
      alt: "Seating and artwork inside the Farrayeh Law office",
      width: 683,
      height: 1024,
    },
  },

  form: {
    submitLabel: "Book a consultation",
    successMessage: "Thank you — we’ll get back to you shortly.",
    fields: {
      firstName: {
        label: "First name (required)",
        placeholder: "Your first name",
      },
      lastName: {
        label: "Last name (required)",
        placeholder: "Your last name",
      },
      phone: {
        label: "Phone number (required)",
        placeholder: "Your phone number",
      },
      email: {
        label: "Email address (required)",
        placeholder: "Your email address",
      },
      matter: {
        label: "Type of matter (required)",
        placeholder: "Select a service",
      },
      date: { label: "Preferred date (required)", placeholder: "" },
      time: {
        label: "Preferred time",
        placeholder: "Any time",
      },
      details: {
        label: "About your matter",
        placeholder: "Briefly describe your matter",
      },
    },
    /** Same six services as the Services page */
    matters: [
      "Corporate Law",
      "Litigation & Disputes",
      "Family Matters",
      "Contracts & Drafting",
      "Real Estate",
      "Legal Consultations",
    ],
    times: ["Morning", "Afternoon"],
  },

  footer: siteFooter,
};
