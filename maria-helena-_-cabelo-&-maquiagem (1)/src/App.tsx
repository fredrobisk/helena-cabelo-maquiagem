import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ServiceExperience from './components/ServiceExperience';
import LocationHours from './components/LocationHours';
import WhatsAppCTA from './components/WhatsAppCTA';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ImageManagerModal from './components/ImageManagerModal';

import { HERO_IMAGE, ABOUT_IMAGE, PORTFOLIO_DATA } from './data/siteData';
import { PortfolioItem } from './types';

export default function App() {
  const [heroImage, setHeroImage] = useState<string>(HERO_IMAGE);
  const [aboutImage, setAboutImage] = useState<string>(ABOUT_IMAGE);
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(PORTFOLIO_DATA);
  const [photoManagerOpen, setPhotoManagerOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#312A25] font-sans antialiased overflow-x-hidden selection:bg-[#B89A5E]/20 selection:text-[#312A25]">
      {/* 1. Header Navigation */}
      <Navbar onOpenPhotoManager={() => setPhotoManagerOpen(true)} />

      <main id="main-content">
        {/* 2. Hero Section */}
        <Hero heroImage={heroImage} />

        {/* 3. Sobre Maria Helena */}
        <About aboutImage={aboutImage} />

        {/* 4. Serviços */}
        <Services />

        {/* 5. Portfólio */}
        <Portfolio portfolioItems={portfolioItems} />

        {/* 6. Experiência de atendimento */}
        <ServiceExperience />

        {/* 7. Localização e horários */}
        <LocationHours />

        {/* 8. CTA final */}
        <WhatsAppCTA />
      </main>

      {/* 9. Footer */}
      <Footer onOpenPhotoManager={() => setPhotoManagerOpen(true)} />

      {/* Floating WhatsApp Discrete Button */}
      <FloatingWhatsApp />

      {/* Image Manager Modal */}
      <ImageManagerModal
        isOpen={photoManagerOpen}
        onClose={() => setPhotoManagerOpen(false)}
        heroImage={heroImage}
        setHeroImage={setHeroImage}
        aboutImage={aboutImage}
        setAboutImage={setAboutImage}
        portfolioItems={portfolioItems}
        setPortfolioItems={setPortfolioItems}
      />
    </div>
  );
}
