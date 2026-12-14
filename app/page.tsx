import { About } from "@/components/About";
import { CategoryTicker } from "@/components/CategoryTicker";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { SelectedWork } from "@/components/SelectedWork";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Hero />
        <CategoryTicker />
        <SelectedWork />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
