import { AmbientBackground } from "@/components/AmbientBackground";
import { EventForm } from "@/components/EventForm";
import { EventKits } from "@/components/EventKits";
import { Experience } from "@/components/Experience";
import { FAQ } from "@/components/FAQ";
import { Features } from "@/components/Features";
import { FlavorQuiz } from "@/components/FlavorQuiz";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <AmbientBackground />
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Features />
          <MenuSection />
          <EventKits />
          <Experience />
          <FlavorQuiz />
          <Gallery />
          <EventForm />
          <FAQ />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </>
  );
}
