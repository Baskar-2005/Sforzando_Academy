import { AppReadyProvider } from "@/contexts/AppReadyContext";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Courses } from "@/components/sections/Courses";
import { Piano } from "@/components/sections/Piano";
import { Teachers } from "@/components/sections/Teachers";
import { LearningPath } from "@/components/sections/LearningPath";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Testimonials } from "@/components/sections/Testimonials";
import { Events } from "@/components/sections/Events";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { WhatsAppFAB } from "@/components/ui/WhatsAppFAB";

export default function Home() {
  return (
    <AppReadyProvider>
      <LoadingScreen />
      <div className="min-h-screen font-sans">
        <ScrollProgress />
        <Navbar />
        <WhatsAppFAB />
        <main>
          <Hero />
          <Stats />
          <About />
          <Courses />
          <Piano />
          <Teachers />
          <LearningPath />
          <WhyChoose />
          <Testimonials />
          <Events />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </AppReadyProvider>
  );
}
