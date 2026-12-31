import Link from "next/link";
import { profile } from "@/data/profile";
import projects from "@/content/projects.json";
import { posts } from "@/lib/content";
import { Rotator } from "@/components/client";
import { Publications, Research, Timeline, Skills } from "@/components/blocks";
export default function Home() {
  return <>
    <section className="hero">
      <div><h1>{profile.name}</h1><p>{profile.title}</p><p>{profile.intro}</p><p>Exploring <Rotator words={profile.interests} /></p>
        <div className="actions"><Link href="/publications">View publications</Link><Link href="/projects">Explore projects</Link><a href={profile.cv} download>Download CV</a><Link href="/contact">Contact me</Link></div></div>
      <img className="photo" src={profile.photo} alt={profile.name} />
    </section>
    <h2>Research interests</h2><Research />
    <h2>Featured publication</h2><Publications />
    <h2>Selected projects</h2>{projects.slice(0, 3).map(p => <Link className="row" key={p.slug} href={`/projects/${p.slug}`}><h3>{p.title}</h3><p>{p.summary}</p></Link>)}
    <h2>Highlights and journey</h2><Timeline />
    <h2>Technical skills</h2><Skills />
    <h2>Writing</h2>{posts().slice(0, 3).map(p => <Link className="row" key={p.slug} href={`/blogs/${p.slug}`}><h3>{p.title}</h3></Link>)}
    <h2>Working on something related?</h2><div className="actions"><Link href="/contact">Get in touch</Link></div>
  </>;
}
