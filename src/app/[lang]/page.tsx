import { About } from "@/components/About";
import { ClinicGallery } from "@/components/ClinicGallery";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { FirstVisit } from "@/components/FirstVisit";
import { Hero } from "@/components/Hero";
import { Materials } from "@/components/Materials";
import { Results } from "@/components/Results";
import { Treatments } from "@/components/Treatments";

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="flex-1 outline-none">
      <Hero />
      <About />
      <Results />
      <Treatments />
      <Materials />
      <ClinicGallery />
      <FirstVisit />
      <Faq />
      <Contact />
    </main>
  );
}
