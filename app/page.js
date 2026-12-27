import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import Experience from "@/components/experience/Experience";
import Footer from "@/components/footer/Footer";
import Hero from "@/components/hero-page";
import Navbar from "@/components/navbar/Navbar";
import Projects from "@/components/projects/Projects";
import SectionReveal from "@/components/section-reveal/SectionReveal";
import Stars from "@/components/star/star";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <Stars count={200} largeCount={50} />
      <Navbar />
      <SectionReveal>
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </SectionReveal>
    </div>
  );
}
