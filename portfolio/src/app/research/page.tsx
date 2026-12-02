import type { Metadata } from "next";
import AdversarialToy from "@/components/AdversarialToy";
import { interests, projects, publications, service } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
  description: "Research interests, publications and ongoing work of Rafat Azad.",
};

export default function Research() {
  const ongoing = projects.filter((p) => p.category === "Research");

  return (
    <div className="container">
      <header className="page-head">
        <h1>Research</h1>
        <p className="lede">
          I’m interested in how well machine learning models hold up outside the conditions they were tested on,
          especially forecasting models for energy.
        </p>
      </header>

      <section className="section">
        <h2>Interests</h2>
        <div className="grid">
          {interests.map((i) => (
            <div className="card" key={i.title}>
              <h3>{i.title}</h3>
              <p className="muted">{i.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Ongoing work</h2>
        <div className="grid">
          {ongoing.map((p) => (
            <div className="card" key={p.slug}>
              <div className="meta"><span className="chip">{p.status}</span></div>
              <h3>{p.title}</h3>
              <p className="muted">{p.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Publications</h2>
        <ul className="list">
          {publications.map((p) => (
            <li className="row" key={p.doi}>
              <h3>{p.title ?? `${p.kind}, ${p.venue}`}</h3>
              <div className="muted">
                {p.title ? `${p.kind}, ${p.venue}` : p.role}
                {p.title ? ` · ${p.role}` : ""}
                {p.year ? ` · ${p.year}` : ""}
              </div>
              <div>
                <a href={`https://doi.org/${p.doi}`} rel="noopener">doi:{p.doi}</a>
              </div>
            </li>
          ))}
        </ul>
        <p className="muted">{service.join(" · ")}</p>
      </section>

      <section className="section">
        <h2>Try it: how fragile is a classifier?</h2>
        <p className="lede" style={{ marginBottom: 24 }}>
          Drag the slider to apply a small, worst-case nudge to every point and watch accuracy fall.
        </p>
        <AdversarialToy />
      </section>
    </div>
  );
}
