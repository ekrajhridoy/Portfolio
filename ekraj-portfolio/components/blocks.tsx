import pubs from "@/content/publications.json";
import exp from "@/content/experience.json";
import { research, skills } from "@/data/research";

export const Publications = () => <>{pubs.map(p => <article className="row" key={p.title}>
  <h3>{p.title}</h3><p>{p.authors} {p.venue}, {p.status.toLowerCase()}.</p><p>{p.summary}</p>
  <small>{p.keywords.join(", ")}</small>
  <div className="actions">{Object.entries(p.links).map(([k, v]) => <a key={k} href={v}>{k}</a>)}</div>
</article>)}</>;
export const Research = () => <div className="grid">{research.map(r => <div key={r.name}><h3>{r.name}</h3><p>{r.text}</p></div>)}</div>;
export const Timeline = () => <ol className="time">{exp.map(e => <li key={e.title}><small>{[e.year, e.kind].filter(Boolean).join(", ")}</small><h3>{e.title}</h3><p>{e.detail}</p></li>)}</ol>;
export const Skills = () => <dl>{Object.entries(skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
