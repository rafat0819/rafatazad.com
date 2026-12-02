import Link from "next/link";
import { projects, now } from "@/lib/data";
import { getAllPosts, formatDate } from "@/lib/posts";
import { site } from "@/lib/site";

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const posts = getAllPosts().slice(0, 2);

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="eyebrow">{site.tagline}</div>
          <h1>
            Rafat <span className="hl">Azad</span>
          </h1>
          <p className="lede">
            I build forecasting systems and software for energy markets, and I study how reliable deep learning
            forecasts are when conditions change. Based in {site.location.split(",")[0]}, working with an Australian team.
          </p>
          <div className="cta">
            <Link className="btn primary" href="/projects/">See my work</Link>
            <Link className="btn" href="/about/">About me</Link>
            <Link className="btn" href="/contact/">Get in touch</Link>
          </div>
          <div className="now" aria-label="What I'm doing now">
            {now.map((n) => (
              <span className="chip plain" key={n}>{n}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>What I work on</h2>
          <div className="grid">
            <div className="card">
              <h3>Software and product</h3>
              <p className="muted">Leading and building energy trading software, from requirements through to deployment.</p>
            </div>
            <div className="card">
              <h3>Forecasting</h3>
              <p className="muted">Forecasting pipelines for smart meters and solar generation, from baselines to deep learning.</p>
            </div>
            <div className="card">
              <h3>Research</h3>
              <p className="muted">Evaluation and adversarial robustness of forecasting and imaging models.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Selected projects</h2>
          <div className="grid">
            {featured.map((p) => (
              <Link key={p.slug} href={`/projects/#${p.slug}`} className="card">
                <div className="meta">
                  <span className={`chip${p.status === "Live" ? " live" : ""}`}>{p.status}</span>
                  <span className="muted">{p.category}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="muted">{p.summary}</p>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 20 }}><Link href="/projects/">All projects →</Link></p>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section">
          <div className="container">
            <h2>Latest writing</h2>
            <div className="grid">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}/`} className="card">
                  <div className="meta muted">{formatDate(p.date)} · {p.minutes} min read</div>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
