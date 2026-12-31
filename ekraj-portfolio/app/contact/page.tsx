import { ContactForm } from "@/components/client";
import { profile } from "@/data/profile";
export const metadata = { title: "Contact" };
export default () => <><h1>Contact</h1><p>Write to <a href={`mailto:${profile.email}`}>{profile.email}</a> or use the form.</p><ContactForm /></>;
