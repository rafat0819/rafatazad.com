import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  const links = [
    ["LinkedIn", site.links.linkedin],
    ["GitHub", site.links.github],
    ["Scholar", site.links.scholar],
  ].filter(([, href]) => href);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: "var(--text)" }}>{site.name}</strong>
          <div>{site.tagline} · {site.location}</div>
          <div>© {new Date().getFullYear()}</div>
        </div>
        <div className="footer-links">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
          <Link href="/football/">Football</Link>
        </div>
        <div className="footer-links">
          <a href={`mailto:${site.email}`}>Email</a>
          {links.map(([label, href]) => (
            <a key={label} href={href} rel="me noopener">{label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
