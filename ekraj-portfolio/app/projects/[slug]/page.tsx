import { notFound } from "next/navigation";
import projects from "@/content/projects.json";
import { profile } from "@/data/profile";
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(p => ({ slug: p.slug }));
export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = projects.find(x => x.slug === slug); if (!p) notFound();
  return <article><h1>{p.title}</h1><p>{p.summary}</p><ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul><p><small>{p.tech.join(", ")}</small></p><div className="actions"><a href={profile.links.GitHub + "?tab=repositories"}>Browse my repositories</a></div></article>;
}
