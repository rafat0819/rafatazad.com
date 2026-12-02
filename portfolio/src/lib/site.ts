// Site-wide settings. Edit this file first.
// Empty links are hidden automatically.

export const site = {
  name: "Rafat Azad",
  tagline: "Machine learning & energy systems",
  description:
    "Rafat Azad builds forecasting systems and software for energy markets, and researches how reliable deep learning forecasts are when conditions change.",
  url: "https://rafatazad.com",
  email: "rafat0819@gmail.com",
  location: "Dhaka, Bangladesh",
  links: {
    linkedin: "https://www.linkedin.com/in/rafat-azad/",
    github: "https://github.com/rafat0819",
    scholar: "", // Google Scholar or ORCID profile
    instagram: "", // optional, not shown anywhere yet
  },
  // Contact form endpoint (e.g. Formspree: https://formspree.io/f/xxxxxxx).
  // Set NEXT_PUBLIC_FORM_ENDPOINT at build time. Without it the form opens the visitor's email app.
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
};

export const nav = [
  { href: "/about/", label: "About" },
  { href: "/research/", label: "Research" },
  { href: "/projects/", label: "Projects" },
  { href: "/blog/", label: "Blog" },
  { href: "/life/", label: "Life" },
  { href: "/contact/", label: "Contact" },
];
