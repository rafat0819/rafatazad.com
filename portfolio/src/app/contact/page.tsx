import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Rafat Azad.",
};

export default function Contact() {
  const links = [
    ["LinkedIn", site.links.linkedin],
    ["GitHub", site.links.github],
    ["Google Scholar", site.links.scholar],
  ].filter(([, href]) => href);

  return (
    <div className="container">
      <header className="page-head">
        <h1>Contact</h1>
        <p className="lede">
          Email is the best way to reach me. I’m happy to talk about forecasting, energy software and research.
        </p>
      </header>

      <section className="section">
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {links.map(([label, href]) => (
            <span key={label}> · <a href={href} rel="me noopener">{label}</a></span>
          ))}
        </p>
        <ContactForm />
      </section>
    </div>
  );
}
