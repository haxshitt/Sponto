import React from 'react';

const services = [
  {
    title: 'Detailed Diagnosis',
    subtitle: 'Advanced engine & electrical',
    tag: 'INSPECTION',
    image: '/image_1.jpg'
  },
  {
    title: 'Pickup & Drop',
    subtitle: 'Hassle-free service at your door',
    tag: 'CONVENIENCE',
    image: '/image_2.jpg'
  },
  {
    title: 'General Repair',
    subtitle: 'Complete vehicle diagnostics and',
    tag: 'MAINTENANCE',
    image: '/image_3.webp'
  },
  {
    title: 'Oil Change',
    subtitle: 'High quality synthetic oil',
    tag: 'QUICK SERVICE',
    image: '/image_1.jpg'
  },
  {
    title: 'Battery Service',
    subtitle: 'Health check & replacements',
    tag: 'REPLACEMENT',
    image: '/image_2.jpg'
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 text-center w-full relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="inline-block bg-primary/10 text-primary font-bold text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          Services We Offer
        </div>
        
        <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
          Servicing, Simplified with <span className="text-primary">Sponto</span>
        </h2>
        <p className="text-gray-500 mb-12">
          From repairs and diagnostics to routine maintenance, we've got you covered.<br/>
          <span className="font-semibold text-spontoDark">Choose reliability, choose Sponto.</span>
        </p>
      </div>

      {/* Marquee container full width */}
      <div className="relative flex overflow-hidden pb-8 w-full max-w-[100vw]">
        
        {/* Left Fade */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-marquee hover:[animation-play-state:paused] gap-6 w-max px-4">
          {[...services, ...services, ...services].map((service, idx) => (
          <div 
            key={idx} 
            className="group relative w-80 h-[400px] flex-shrink-0 rounded-[32px] overflow-hidden cursor-pointer shadow-lg"
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${service.image})` }}
            ></div>
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/80 to-transparent opacity-60 md:opacity-90"></div>
            
            {/* Content */}
            <div className="absolute bottom-0 left-0 p-8 text-left w-full">
              <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-2">{service.tag}</p>
              <h3 className="text-white text-2xl font-bold mb-1 leading-tight">{service.title}</h3>
              <p className="text-gray-300 text-xs">{service.subtitle}</p>
            </div>
          </div>
        ))}
        </div>

        {/* Right Fade */}
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

      </div>
    </section>
  );
};

export default ServicesSection;
