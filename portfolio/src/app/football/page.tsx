import type { Metadata } from "next";
import PenaltyGame from "@/components/PenaltyGame";

export const metadata: Metadata = {
  title: "Football",
  description: "Arsenal supporter, recreational player, and a small penalty game.",
};

export default function Football() {
  return (
    <div className="container">
      <header className="page-head">
        <h1>Football</h1>
        <p className="lede">
          I support Arsenal and play football recreationally. Take five penalties below.
        </p>
      </header>

      <section className="section">
        <PenaltyGame />
      </section>

      <section className="section">
        <p className="muted">
          For fixtures and results, the club’s own site is the best source:{" "}
          <a href="https://www.arsenal.com/fixtures" rel="noopener">arsenal.com/fixtures</a>.
        </p>
      </section>
    </div>
  );
}
