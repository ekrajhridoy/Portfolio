import Link from "next/link";
import { posts } from "@/lib/content";
export const metadata = { title: "Blog" };
export default () => <><h1>Blog</h1>{posts().map(p => <Link className="row" key={p.slug} href={`/blogs/${p.slug}`}><h3>{p.title}</h3><small>{p.category}, {p.date}, {p.minutes} min read</small></Link>)}</>;
