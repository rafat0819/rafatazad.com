import { interests, projects, publications } from "@/lib/data";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

export function GET() {
  const pages = [
    { title: "Home", url: "/", description: "Introduction", type: "Page" },
    { title: "About", url: "/about/", description: "Career, education and skills", type: "Page" },
    { title: "Research", url: "/research/", description: "Interests, publications and an interactive demo", type: "Page" },
    { title: "Projects", url: "/projects/", description: "Software and research projects", type: "Page" },
    { title: "Blog", url: "/blog/", description: "Notes on forecasting, research and software", type: "Page" },
    { title: "Life", url: "/life/", description: "Football, food and life outside work", type: "Page" },
    { title: "Football", url: "/football/", description: "Penalty game and Arsenal", type: "Page" },
    { title: "Contact", url: "/contact/", description: "Get in touch", type: "Page" },
  ];

  const items = [
    ...pages,
    ...projects.map((p) => ({
      title: p.title,
      url: `/projects/#${p.slug}`,
      description: `${p.summary} ${p.stack.join(" ")}`.slice(0, 140),
      type: "Project",
    })),
    ...interests.map((i) => ({ title: i.title, url: "/research/", description: i.text, type: "Research" })),
    ...publications.map((p) => ({
      title: p.title ?? `${p.kind}, ${p.venue}`,
      url: "/research/",
      description: `${p.role} · doi:${p.doi}`,
      type: "Publication",
    })),
    ...getAllPosts().map((p) => ({
      title: p.title,
      url: `/blog/${p.slug}/`,
      description: p.summary,
      type: "Post",
    })),
  ];

  return Response.json(items);
}
