import { siteFooter, siteNav } from "./site";
import type { ContactPageContent } from "./types";

/**
 * Typed Contact page content — form + location map.
 */
export async function getContactContent(): Promise<ContactPageContent> {
  return contactContent;
}

const contactContent: ContactPageContent = {
  nav: siteNav,

  hero: {
    label: "Contact Us",
    title: "We're here *to help*",
    description:
      "Reach out to our dedicated support team for any assistance you may need.",
  },

  form: {
    submitLabel: "Contact Us",
    fields: {
      firstName: {
        label: "First name",
        placeholder: "Your first name",
      },
      lastName: {
        label: "Last name",
        placeholder: "Your last name",
      },
      phone: {
        label: "Phone number",
        placeholder: "Your phone number",
      },
      email: {
        label: "Email address (required)",
        placeholder: "Your email address",
      },
      message: {
        label: "Enter your messages",
        placeholder: "Type your messages",
      },
    },
  },

  location: {
    label: "Location",
    title: "Visit *our office*",
    address: "Farrayeh Law — Al Qassim, Saudi Arabia",
    /** Google Maps embed — Al Qassim region */
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Al%20Qassim%2C%20Saudi%20Arabia&z=12&output=embed",
  },

  footer: siteFooter,
};
