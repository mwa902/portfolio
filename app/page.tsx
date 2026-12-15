import Hero             from "@/components/Hero";
import About            from "@/components/About";
import Skills           from "@/components/Skills";
import Experience       from "@/components/Experience";
import FeaturedProjects from "@/components/FeaturedProjects";
import Contact          from "@/components/Contact";
import Footer           from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <FeaturedProjects />
      <Contact />
      <Footer />
    </>
  );
}
