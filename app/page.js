import About from "@/components/about/About";
import Contact from "@/components/contact/Contact";
import Experience from "@/components/experience/Experience";
import Hero from "@/components/hero-page";
import Navbar from "@/components/navbar/Navbar";
import Projects from "@/components/projects/Projects";
import Stars from "@/components/star/star";
import { footerInfo } from "@/app/personal-info/links";
import { personalInfo } from "@/app/personal-info/personal-info";
import styles from "@/components/hero-page.module.css";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      <Stars count={200} largeCount={50} />
      <Navbar />
      <div className="relative z-10">
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <footer className={styles.footer}>© {footerInfo.year} {personalInfo.name}</footer>
      </div>
    </div>
  );
}
