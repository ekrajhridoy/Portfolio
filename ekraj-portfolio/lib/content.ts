import fs from "fs";
import { marked } from "marked";
const dir = process.cwd() + "/content/blogs";
export function posts() {
  return fs.readdirSync(dir).filter(f => f.endsWith(".md")).map(f => {
    const [, head, body] = fs.readFileSync(`${dir}/${f}`, "utf8").replace(/\r/g, "").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
    const meta = Object.fromEntries(head.split("\n").map(l => [l.split(":")[0], l.slice(l.indexOf(":") + 1).trim()]));
    return { slug: f.slice(0, -3), title: meta.title, date: meta.date, category: meta.category,
      minutes: Math.ceil(body.split(/\s+/).length / 200), html: marked.parse(body) as string };
  }).sort((a, b) => b.date.localeCompare(a.date));
}
