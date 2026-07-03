import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        {/* Founder, Services, Portfolio, Process, Why Choose Us,
            Testimonials, FAQ, Blog, Contact sections are built next,
            section by section. */}
      </main>
    </>
  );
}
