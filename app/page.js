import HeroPage from "./hero-page/page";
import AboutPage from "./about/page";
import Header from "@/components/header/header";
import Stars from "@/components/star/star";
import ProjectsPage from "./projects/page";
import ExperiencePage from "./experience/page";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-black">
      <Stars count={200} largeCount={50} />
      <div className="relative z-10">
        <Header />
        <main>
          <HeroPage />
          <AboutPage />
          <ProjectsPage />
          <ExperiencePage />
        </main>
        <Footer />
      </div>
    </div>
  );
}
