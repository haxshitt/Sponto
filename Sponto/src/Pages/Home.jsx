import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import HeroSection from '../Components/HeroSection';
import ServicesSection from '../Components/ServicesSection';
import StatsSection from '../Components/StatsSection';
import HowItWorksSection from '../Components/HowItWorksSection';
import FeaturesSection from '../Components/FeaturesSection';
import DownloadBanner from '../Components/DownloadBanner';
import ComparisonSection from '../Components/ComparisonSection';
import WomenSafetySection from '../Components/WomenSafetySection';
import TestimonialsSection from '../Components/TestimonialsSection';
import FAQSection from '../Components/FAQSection';
import CTABanner from '../Components/CTABanner';
import ReadyBanner from '../Components/ReadyBanner';
import Footer from '../Components/Footer';

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollToSection) {
      const targetId = location.state.scrollToSection;
      
      // Clear navigation state so scrolling doesn't re-trigger on reload
      window.history.replaceState({}, document.title);

      const element = document.getElementById(targetId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <HowItWorksSection />
      <FeaturesSection />
      <DownloadBanner />
      <ComparisonSection />
      <WomenSafetySection />
      <TestimonialsSection />
      <FAQSection />
      <CTABanner />
      <ReadyBanner />
      <Footer />
    </div>
  );
};

export default Home;
