import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on forecasting, research and building software.",
};

export default function Blog() {
  const posts = getAllPosts();

  return (
    <div className="container">
      <header className="page-head">
        <h1>Blog</h1>
        <p className="lede">Notes on forecasting, research and building software.</p>
      </header>

      <section className="section">
        {posts.length === 0 ? (
          <p className="muted">No posts yet.</p>
        ) : (
          <div className="grid" style={{ gridTemplateColumns: "1fr" }}>
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}/`} className="card">
                <div className="meta muted">
                  {formatDate(p.date)} · {p.minutes} min read
                </div>
                <h2 style={{ fontSize: "1.35rem" }}>{p.title}</h2>
                <p className="muted">{p.summary}</p>
                {p.tags.length > 0 && (
                  <div className="tags">
                    {p.tags.map((t) => <span className="chip plain" key={t}>{t}</span>)}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
