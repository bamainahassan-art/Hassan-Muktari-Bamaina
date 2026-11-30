import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { CareerSection } from './components/CareerSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-[#101D36]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <CareerSection />
        <ExpertiseSection />
        <PhilosophySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
