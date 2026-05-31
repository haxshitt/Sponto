import React from 'react';
import { MapPin } from 'lucide-react';

const centerImg = '/Screenshot_2026-05-31-13-56-06-808_com.sponto.jpg';
const rightImg = '/Screenshot_2026-05-31-13-52-33-758_com.sponto.jpg';
const leftImg = '/Screenshot_2026-05-31-13-53-04-667_com.sponto.jpg';

const HeroSection = () => {
  return (
    <section className="pt-40 pb-20 px-4 flex flex-col items-center text-center relative overflow-x-hidden">
      {/* Background glow effects can be added here if needed */}
      <div className="absolute top-20 left-[10%] opacity-20 rotate-45 text-primary">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
      </div>
      <div className="absolute top-40 right-[15%] opacity-20 text-primary">
        <MapPin size={40} />
      </div>

      <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 text-sm font-semibold text-spontoDark shadow-sm border border-gray-100 mb-8">
        <span className="w-2 h-2 rounded-full bg-primary"></span>
        Service Available in your city
      </div>

      <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-spontoDark max-w-[1100px] leading-[1.1] mb-6">
        India's First <span className="text-primary relative inline-block">
          in Minutes
          <span className="absolute bottom-0 left-0 w-full h-1 bg-primary/30 rounded-full translate-y-2"></span>
        </span> <br />
        Mechanic on-demand app
      </h1>

      <p className="text-lg text-gray-500 mb-10 max-w-xl">
        Get verified, trusted & trained mechanics. <br/>
        Fast, Reliable and 100% Transparent.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        {/* Google Play Button */}
        <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity">
          <img src="/google-play-badge.svg" alt="Get it on Google Play" className="h-12 sm:h-14 w-auto" />
        </a>
        {/* App Store Button */}
        <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity">
          <img src="/app-store-badge.svg" alt="Download on the App Store" className="h-12 sm:h-14 w-auto" />
        </a>
      </div>

      {/* App Mockups Showcase */}
      <div className="relative mt-20 w-full max-w-[1200px] mx-auto h-[540px] lg:h-[580px] hidden md:flex justify-center items-start perspective-[2000px]">
        {/* Left App Screen */}
        <div className="absolute left-0 lg:left-[2%] xl:left-[5%] top-16 w-[160px] lg:w-[180px] xl:w-[200px] rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-white/80 transform -rotate-6 hover:-rotate-3 hover:-translate-y-4 hover:z-30 transition-all duration-500 z-10 backdrop-blur-md opacity-95 hover:opacity-100">
          <img src={leftImg} alt="Sponto Left Screen" className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
        </div>
        
        {/* Right App Screen */}
        <div className="absolute right-0 lg:right-[2%] xl:right-[5%] top-16 w-[160px] lg:w-[180px] xl:w-[200px] rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-white/80 transform rotate-6 hover:rotate-3 hover:-translate-y-4 hover:z-30 transition-all duration-500 z-10 backdrop-blur-md opacity-95 hover:opacity-100">
          <img src={rightImg} alt="Sponto Right Screen" className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
        </div>

        {/* Center App Screen */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 z-20 flex flex-col items-center group">
          {/* Glow effect */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[80px] rounded-full -z-10 transition-all duration-700 group-hover:bg-primary/30 group-hover:blur-[100px]"></div>
          
          <div className="w-[200px] lg:w-[220px] xl:w-[240px] rounded-[2.5rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border-[6px] border-white transform group-hover:-translate-y-4 group-hover:scale-[1.02] transition-all duration-700 ease-out bg-white">
            <img src={centerImg} alt="Sponto Main Screen" className="w-full h-auto object-cover rounded-[2rem]" />
          </div>
        </div>
      </div>
      
      {/* Mobile view for images */}
      <div className="mt-16 w-full flex flex-col items-center gap-8 md:hidden">
         <div className="w-[85%] max-w-[260px] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20 border-[6px] border-white relative">
            <img src={centerImg} alt="Sponto Main Screen" className="w-full h-auto object-cover" />
         </div>
      </div>

      {/* Trusted text */}
      <div className="mt-20 md:mt-12 lg:mt-8 relative z-10 w-full text-center mb-10">
        <p className="text-[#64748b] font-bold tracking-[0.25em] uppercase text-[10px] md:text-xs">
          TRUSTED BY 1000+ CUSTOMERS
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
