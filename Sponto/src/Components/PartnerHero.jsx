import React from 'react';
import { ArrowRight, TrendingUp, Wallet, Users, ShieldCheck, IndianRupee } from 'lucide-react';

const PartnerHero = () => {
  return (
    <section className="pt-32 pb-10 px-4 max-w-[1100px] mx-auto flex flex-col lg:flex-row items-center justify-center gap-16 lg:gap-20 relative overflow-hidden">
      
      {/* Left Content */}
      <div className="lg:w-1/2 z-10">
        <div className="inline-flex items-center gap-2 bg-white border border-gray-100 rounded-full px-4 py-1.5 shadow-sm mb-8">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
          <span className="text-[10px] font-bold text-gray-500 tracking-widest uppercase">Hiring in 12+ Cities</span>
        </div>

        <h1 className="text-4xl lg:text-[56px] font-extrabold text-spontoDark leading-[1.1] mb-6">
          Turn your skill into <br />
          <span className="text-primary">₹15,120+</span> <span className="text-spontoDark font-medium text-3xl lg:text-4xl">monthly</span> <br />
          <span className="text-spontoDark font-medium text-3xl lg:text-4xl">earnings</span>
        </h1>

        <p className="text-gray-500 text-lg mb-10 max-w-lg leading-relaxed">
          Join 1,000+ partners who are their own boss. Zero joining fees. Daily payouts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#e8fbf3] flex items-center justify-center text-primary">
              <TrendingUp size={16} />
            </div>
            <span className="font-bold text-spontoDark text-sm">High Demand Orders</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#e8fbf3] flex items-center justify-center text-primary">
              <Wallet size={16} />
            </div>
            <span className="font-bold text-spontoDark text-sm">Weekly Bank Payouts</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#e8fbf3] flex items-center justify-center text-primary">
              <Users size={16} />
            </div>
            <span className="font-bold text-spontoDark text-sm">Community Support</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#e8fbf3] flex items-center justify-center text-primary">
              <ShieldCheck size={16} />
            </div>
            <span className="font-bold text-spontoDark text-sm">Insurance Benefits</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <button className="w-full sm:w-auto bg-[#0f172a] text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#1e293b] transition-colors shadow-lg shadow-blue-900/20">
            Join as Partner <ArrowRight size={18} />
          </button>
          <p className="text-sm font-semibold text-spontoDark">500+ Joined this week</p>
        </div>
      </div>

      {/* Right Content - Phone Mockup */}
      <div className="lg:w-1/2 relative flex justify-center z-10 w-full mt-10 lg:mt-0">
        
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[100px] rounded-full z-0"></div>

        {/* Phone Frame */}
        <div className="relative z-10 w-[320px] h-[600px] bg-[#0A0F1C] rounded-[50px] shadow-2xl overflow-hidden flex flex-col items-center">
          
          {/* Payout Notification Card */}
          <div className="bg-white rounded-2xl p-5 w-[85%] mt-12 shadow-lg z-20">
            <p className="text-[10px] font-bold text-primary tracking-widest uppercase mb-1">Payout Received</p>
            <p className="text-2xl font-extrabold text-spontoDark">₹ 8,450.00</p>
          </div>

          {/* Center Graphic */}
          <div className="flex-1 flex flex-col items-center justify-center w-full relative">
            <div className="w-20 h-20 rounded-full border border-gray-700 flex items-center justify-center">
              <IndianRupee className="text-white" size={32} />
            </div>
          </div>

          {/* Bottom Text */}
          <div className="pb-16 text-center px-8">
            <p className="text-gray-400 text-sm italic">
              "See how Sponto changed my daily earnings."
            </p>
          </div>
        </div>

        {/* Floating Bubble Bottom Left */}
        <div className="absolute -bottom-6 -left-4 lg:left-10 z-30 bg-white rounded-2xl p-5 shadow-xl border border-gray-50">
          <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-1">Total Earned</p>
          <p className="text-2xl font-extrabold text-spontoDark">₹4.2L</p>
        </div>
      </div>

    </section>
  );
};

export default PartnerHero;
