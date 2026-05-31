import React from 'react';

const DownloadBanner = () => {
  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <div className="bg-spontoDark rounded-[40px] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/20 blur-[80px] rounded-full"></div>
        
        <div className="text-left md:w-3/5 z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight whitespace-normal md:whitespace-nowrap">
            Download <span className="text-primary">Sponto</span> Today
          </h2>
          <p className="text-gray-300 text-lg max-w-lg">
            Experience the future of vehicle maintenance. Verified mechanics, transparent pricing, instant service.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full md:w-auto z-10">
          <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity">
            <img src="/google-play-badge.svg" alt="Get it on Google Play" className="h-12 sm:h-14 w-auto" />
          </a>
          <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity">
            <img src="/app-store-badge.svg" alt="Download on the App Store" className="h-12 sm:h-14 w-auto" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default DownloadBanner;
