import React from 'react';
import { ArrowRight, Clock, IndianRupee, ShieldCheck, Shield } from 'lucide-react';

const comparisons = [
  {
    oldTitle: 'Waiting hours for a mechanic',
    newTitle: 'Expert arrives in 15 Minutes',
    newDesc: 'GPS-tracked fleet dispatched instantly.',
    icon: <Clock size={20} className="text-white" />
  },
  {
    oldTitle: 'Haggling over hidden costs',
    newTitle: '100% Transparent Pricing',
    newDesc: 'Pre-approved rate card. No surprises.',
    icon: <IndianRupee size={20} className="text-white" />
  },
  {
    oldTitle: 'Trusting unverified strangers',
    newTitle: 'KYC Verified Professionals',
    newDesc: 'Strict background checks & skills test.',
    icon: <ShieldCheck size={20} className="text-white" />
  },
  {
    oldTitle: 'No guarantee on repairs',
    newTitle: '7-Day Service Warranty',
    newDesc: 'Free rework if you aren\'t satisfied.',
    icon: <Shield size={20} className="text-white" />
  }
];

const ComparisonSection = () => {
  return (
    <section className="py-20 px-4 text-center max-w-6xl mx-auto">
      <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
        The Reality Check
      </div>
      
      <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4 leading-tight">
        Don't let <span className="text-primary italic">average</span> <br/> slow you down.
      </h2>
      <p className="text-gray-500 mb-8 max-w-2xl mx-auto">
        We identified every pain point in the traditional mechanic process and solved it with technology.
      </p>

      {/* Trust Badge */}
      <div className="inline-flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-full px-6 py-2 mb-16">
        <div className="flex -space-x-2">
          <div className="w-6 h-6 rounded-full bg-primary border-2 border-white"></div>
          <div className="w-6 h-6 rounded-full bg-spontoDark border-2 border-white"></div>
          <div className="w-6 h-6 rounded-full bg-yellow-400 border-2 border-white"></div>
        </div>
        <span className="text-sm font-bold text-spontoDark">1000+ Users Trust Sponto</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        {comparisons.map((item, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
            {/* The Old Way */}
            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-[#ef4444] text-[10px] font-bold tracking-widest uppercase mb-1">The Old Way</p>
                <p className="text-gray-500 font-semibold">{item.oldTitle}</p>
              </div>
              <ArrowRight size={20} className="text-spontoDark" />
            </div>

            {/* Sponto Upgrade */}
            <div className="bg-[#e8fbf3] rounded-2xl p-6 flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
                {item.icon}
              </div>
              <div>
                <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1">Sponto Upgrade</p>
                <h4 className="text-spontoDark font-bold text-lg mb-1">{item.newTitle}</h4>
                <p className="text-gray-500 text-sm">{item.newDesc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ComparisonSection;
