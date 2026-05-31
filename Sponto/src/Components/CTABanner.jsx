import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTABanner = () => {
  return (
    <section className="px-4 py-12 max-w-4xl mx-auto">
      <div className="bg-spontoDark rounded-[40px] p-10 md:p-12 text-center flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
        {/* Subtle glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[80px] rounded-full"></div>
        
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 relative z-10">
          Still have questions?
        </h2>
        <p className="text-gray-300 mb-8 relative z-10 text-lg">
          Can't find the answer you're looking for? Please chat to our friendly team.
        </p>
        
        <button className="bg-primary text-white font-bold px-8 py-3.5 rounded-full flex items-center justify-center gap-2 hover:bg-[#0e9f6e] transition-colors shadow-lg relative z-10">
          Get in Touch <ArrowRight size={18} strokeWidth={2.5} />
        </button>
      </div>
    </section>
  );
};

export default CTABanner;
