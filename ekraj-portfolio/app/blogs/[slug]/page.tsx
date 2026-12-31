import { notFound } from "next/navigation";
import { posts } from "@/lib/content";
export const dynamicParams = false;
export const generateStaticParams = () => posts().map(p => ({ slug: p.slug }));
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = posts().find(x => x.slug === slug); if (!p) notFound();
  return <article><h1>{p.title}</h1><p><small>{p.category}, {p.date}, {p.minutes} min read</small></p><div dangerouslySetInnerHTML={{ __html: p.html }} /></article>;
}
