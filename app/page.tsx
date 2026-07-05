import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import FeaturedWork from "@/components/sections/FeaturedWork";
import Archive from "@/components/sections/Archive";
import Skills from "@/components/sections/Skills";
import SoftSkills from "@/components/sections/SoftSkills";
import Experience from "@/components/sections/Experience";
import Recognition from "@/components/sections/Recognition";
import Writing from "@/components/sections/Writing";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import ChatAssistant from "@/components/sections/ChatAssistant";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <FeaturedWork />
        <Archive />
        <Skills />
        <SoftSkills />
        <Experience />
        <Recognition />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <ChatAssistant />
    </>
  );
}
