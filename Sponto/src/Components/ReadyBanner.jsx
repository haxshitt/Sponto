import React from 'react';
import { ArrowRight } from 'lucide-react';

const ReadyBanner = () => {
  return (
    <section className="px-4 pb-20 pt-12 max-w-[1100px] mx-auto">
      <div className="bg-gradient-to-r from-[#e8fbf3] via-[#f0fdf4] to-[#e8fbf3] rounded-[40px] p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 border border-white shadow-sm">
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-spontoDark leading-tight">
            Ready to experience the <br />
            <span className="text-primary">future of service?</span>
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4 w-full lg:w-1/2">
          <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity">
            <img src="/google-play-badge.svg" alt="Get it on Google Play" className="h-10 sm:h-12 w-auto" />
          </a>
          
          <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity">
            <img src="/app-store-badge.svg" alt="Download on the App Store" className="h-10 sm:h-12 w-auto" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReadyBanner;
