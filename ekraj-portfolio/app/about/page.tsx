import { profile } from "@/data/profile";
import { Timeline, Skills } from "@/components/blocks";
export const metadata = { title: "About" };
export default () => <><h1>About</h1><p>I am {profile.name}, a Data Science undergraduate at United International University with experience in machine learning, data analytics and AI application development.</p><p>I contribute to research on multilingual vision-language models and culturally grounded AI benchmarks, and I am interested in LLMs, multimodal AI and applied machine learning.</p><div className="actions"><a href={profile.cv} download>Download CV</a></div><h2>Journey</h2><Timeline /><h2>Skills</h2><Skills /></>;
