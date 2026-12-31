import projects from "@/content/projects.json";
import { posts } from "@/lib/content";
export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return ["", "/about", "/research", "/publications", "/projects", "/blogs", "/experience", "/contact", ...projects.map(p => `/projects/${p.slug}`), ...posts().map(p => `/blogs/${p.slug}`)].map(u => ({ url: base + u }));
}
