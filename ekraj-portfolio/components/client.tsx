"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => setP(scrollY / Math.max(1, document.body.scrollHeight - innerHeight));
    addEventListener("scroll", f); return () => removeEventListener("scroll", f);
  }, []);
  const theme = () => {
    const r = document.documentElement;
    r.dataset.theme = r.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.theme = r.dataset.theme; } catch {}
  };
  return <header>
    <div className="bar" style={{ transform: `scaleX(${p})` }} />
    <Link href="/" className="brand">Ekraj Hridoy</Link>
    <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
    <nav className={open ? "open" : ""}>
      {["about", "research", "publications", "projects", "blogs", "experience", "contact"].map(x =>
        <Link key={x} href={`/${x}`} onClick={() => setOpen(false)} aria-current={path.startsWith(`/${x}`) ? "page" : undefined}>{x[0].toUpperCase() + x.slice(1)}</Link>)}
      <button onClick={theme}>Theme</button>
    </nav>
  </header>;
}

export function Rotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % words.length), 2200); return () => clearInterval(t); }, [words.length]);
  return <span key={i} className="word">{words[i]}</span>;
}

type P = { slug: string; title: string; category: string; summary: string; tech: string[] };
export function Projects({ items }: { items: P[] }) {
  const [q, setQ] = useState(""), [c, setC] = useState("All");
  const shown = items.filter(p => (c === "All" || p.category === c) && (p.title + p.summary + p.tech).toLowerCase().includes(q.toLowerCase()));
  return <>
    <input aria-label="Search projects" placeholder="Search projects" value={q} onChange={e => setQ(e.target.value)} />
    <div className="actions">{["All", ...new Set(items.map(p => p.category))].map(x =>
      <button key={x} aria-pressed={c === x} onClick={() => setC(x)}>{x}</button>)}</div>
    {shown.map(p => <Link className="row" key={p.slug} href={`/projects/${p.slug}`}><h3>{p.title}</h3><p>{p.summary}</p><small>{p.tech.join(", ")}</small></Link>)}
    {!shown.length && <p>No projects match. Clear the search or choose All.</p>}
  </>;
}

export function ContactForm() {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setMsg("");
    const form = e.currentTarget;
    try {
      const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!r.ok) throw 0;
      form.reset(); setMsg("Message sent.");
    } catch { setMsg("Message not sent. Please email me directly."); }
    setBusy(false);
  }
  return <form onSubmit={send}>
    <input name="name" aria-label="Name" placeholder="Name" required maxLength={100} />
    <input name="email" type="email" aria-label="Email" placeholder="Email" required />
    <textarea name="message" aria-label="Message" placeholder="Message" required minLength={10} maxLength={5000} rows={6} />
    <input name="website" className="trap" tabIndex={-1} autoComplete="off" />
    <button disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
    <p role="status">{msg}</p>
  </form>;
}
