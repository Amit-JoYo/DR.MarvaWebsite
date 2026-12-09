import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { FirstVisit } from "@/components/FirstVisit";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Materials } from "@/components/Materials";
import { Treatments } from "@/components/Treatments";

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <Hero />
      <About />
      <Gallery />
      <Treatments />
      <Materials />
      <FirstVisit />
      <Faq />
      <Contact />
    </main>
  );
}
