import React, { useEffect } from 'react';
import PartnerNavbar from '../Components/PartnerNavbar';
import PartnerHero from '../Components/PartnerHero';
import PartnerFeatures from '../Components/PartnerFeatures';
import PartnerSimulator from '../Components/PartnerSimulator';
import PartnerStats from '../Components/PartnerStats';
import PartnerProcess from '../Components/PartnerProcess';
import PartnerWallOfFame from '../Components/PartnerWallOfFame';
import PartnerCTA from '../Components/PartnerCTA';
import Footer from '../Components/Footer';

const Partner = () => {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <PartnerNavbar />
      <PartnerHero />
      <PartnerFeatures />
      <PartnerSimulator />
      <PartnerStats />
      <PartnerProcess />
      <PartnerWallOfFame />
      <PartnerCTA />
      <Footer />
    </div>
  );
};

export default Partner;
