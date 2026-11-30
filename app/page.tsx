import World from "@/components/system/World";
import Chrome from "@/components/system/Chrome";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Research from "@/components/sections/Research";
import Posts from "@/components/sections/Posts";
import Contact from "@/components/sections/Contact";
export default function Page() {
  return (<><World /><Chrome /><main className="relative z-10"><Hero /><About /><Experience /><Education /><Skills /><Projects /><Research /><Posts /><Contact /></main></>);
}
