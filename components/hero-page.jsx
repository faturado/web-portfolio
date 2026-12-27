import { ArrowDown } from "lucide-react";
import { personalInfo } from "@/app/personal-info/personal-info";
import ConstellationStars from "@/components/star/constellation-star";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 pb-12 pt-28">
      <ConstellationStars starCount={80} />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h1 id="hero-title" className="text-4xl font-bold text-white drop-shadow-lg sm:text-5xl md:text-7xl">
          {personalInfo.name}
        </h1>
        <p className="mb-8 mt-4 text-xl text-white/80 drop-shadow-md md:text-2xl">
          {personalInfo.title}
        </p>
        <a href="/#projects" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-red-700 px-5 py-3 font-semibold text-white transition-colors hover:bg-red-600">
          View my work <ArrowDown size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
