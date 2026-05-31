import React, { useEffect } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { ArrowRight, Apple, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const servicesData = [
  {
    image: '/general_repair.png',
    badge: 'MAINTENANCE',
    title: 'General Repair',
    desc: 'Complete vehicle diagnostics and repair.',
  },
  {
    image: '/oil_change.png',
    badge: 'QUICK SERVICE',
    title: 'Oil Change',
    desc: 'High-quality synthetic oil change.',
  },
  {
    image: '/battery_service.png',
    badge: 'REPLACEMENT',
    title: 'Battery Service',
    desc: 'Health check & instant replacement.',
  },
  {
    image: '/roadside_assistance.png',
    badge: 'EMERGENCY',
    title: 'Roadside Assistance',
    desc: 'Breakdown support anywhere.',
  },
  {
    image: '/detailed_diagnosis.png',
    badge: 'INSPECTION',
    title: 'Detailed Diagnosis',
    desc: 'Advanced engine & electrical scanning.',
  },
  {
    image: '/pickup_drop.png',
    badge: 'CONVENIENCE',
    title: 'Pickup & Drop',
    desc: 'We pick up, service, and drop back.',
  }
];

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 mt-8">
          <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-[10px] px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
            Our Services
          </div>
          <h1 className="text-4xl md:text-[56px] font-extrabold text-spontoDark leading-tight mb-6">
            Everything your vehicle needs, <br />
            <span className="text-primary">delivered at your door.</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Explore Sponto's full range of services — from quick fixes to complete maintenance packages, handled by KYC-verified experts.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {servicesData.map((service, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col isolate transform-gpu">
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-primary font-bold text-[10px] px-3 py-1.5 rounded-full tracking-widest uppercase shadow-sm">
                  {service.badge}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <h3 className="font-bold text-spontoDark text-xl mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm mb-6 flex-1">{service.desc}</p>
                <button className="text-primary font-bold text-sm flex items-center gap-2 transition-all group-hover:gap-3 group-hover:text-[#0e9f6e]">
                  Book Now <ArrowRight size={16} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-[#e8fbf3] via-[#f0fdf4] to-[#e8fbf3] rounded-[40px] p-10 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 border border-white shadow-xl relative overflow-hidden">
          <div className="lg:w-1/2 relative z-10 text-center lg:text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark leading-tight">
              Ready to experience the <br />
              <span className="text-primary">future of service?</span>
            </h2>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4 w-full lg:w-1/2 relative z-10">
            <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity">
              <img src="/google-play-badge.svg" alt="Get it on Google Play" className="h-10 sm:h-12 w-auto" />
            </a>
            
            <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity">
              <img src="/app-store-badge.svg" alt="Download on the App Store" className="h-10 sm:h-12 w-auto" />
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
