import { Projects } from "@/components/client";
import projects from "@/content/projects.json";
export const metadata = { title: "Projects" };
export default () => <><h1>Projects</h1><Projects items={projects} /></>;
