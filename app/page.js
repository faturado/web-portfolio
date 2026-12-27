import Hero from "@/components/hero-page";
import Stars from "@/components/star/star";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      <Stars count={200} largeCount={50} />
      <div className="relative z-10">
        <Hero />
      </div>
    </main>
  );
}
