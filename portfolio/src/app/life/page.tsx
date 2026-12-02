import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Life",
  description: "Football, food and life outside work.",
};

export default function Life() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Life</h1>
        <p className="lede">The parts of my week that aren’t code or papers.</p>
      </header>

      <section className="section">
        <div className="grid">
          <div className="card">
            <h3>Football</h3>
            <p className="muted">
              I support Arsenal and play football recreationally. There’s a small penalty game in the football corner.
            </p>
            <Link href="/football/">Go to the football corner →</Link>
          </div>
          <div className="card">
            <h3>Food</h3>
            <p className="muted">I like cooking.</p>
          </div>
          <div className="card">
            <h3>Where I work from</h3>
            <p className="muted">
              I work remotely from Dhaka, Bangladesh, for an Australian company.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
