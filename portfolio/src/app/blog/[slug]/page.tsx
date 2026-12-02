import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost, formatDate } from "@/lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return { title: post.meta.title, description: post.meta.summary };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <div className="container">
      <header className="page-head">
        <p><Link href="/blog/">← All posts</Link></p>
        <h1>{post.meta.title}</h1>
        <p className="muted">
          {formatDate(post.meta.date)} · {post.meta.minutes} min read
        </p>
      </header>
      <article className="section prose" dangerouslySetInnerHTML={{ __html: post.body }} />
    </div>
  );
}
