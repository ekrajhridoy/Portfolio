import "./globals.css";
import { Nav } from "@/components/client";
import { profile } from "@/data/profile";
export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: profile.name, template: `%s | ${profile.name}` },
  description: profile.intro,
  openGraph: { images: [profile.photo] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}" }} />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Instrument+Sans:wght@400;600&display=swap" />
  </head><body>
    <Nav /><main>{children}</main>
    <footer>{Object.entries(profile.links).map(([k, v]) => <a key={k} href={v}>{k}</a>)}<a href="#">Back to top</a></footer>
  </body></html>;
}
