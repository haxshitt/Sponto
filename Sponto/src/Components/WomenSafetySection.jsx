import React from 'react';
import { ShieldCheck, PhoneCall, Lock } from 'lucide-react';

const WomenSafetySection = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-16">
        
        {/* Left Side: Content */}
        <div className="w-full md:w-1/2 text-left">
          <div className="inline-block bg-[#fee2e2] text-[#ef4444] font-bold text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
            Women Safety First
          </div>
          
          <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-6 leading-[1.1]">
            Independent. Safe. <br/>
            <span className="text-primary">Empowered.</span>
          </h2>
          
          <p className="text-gray-500 mb-10 max-w-md leading-relaxed">
            Sponto gives women the freedom and control over their vehicle care. No more waiting on the roadside or depending on strangers.
          </p>

          <div className="flex gap-4">
            {/* Feature 1 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm w-[220px]">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center mb-4 shadow-sm">
                <ShieldCheck size={20} className="text-white" />
              </div>
              <h4 className="font-bold text-spontoDark mb-1 text-sm">Verified Pros</h4>
              <p className="text-xs text-gray-500">Strict background checks & KYC.</p>
            </div>
            {/* Feature 2 */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm w-[220px]">
              <div className="w-10 h-10 rounded-xl bg-[#ef4444] flex items-center justify-center mb-4 shadow-sm">
                <PhoneCall size={20} className="text-white" />
              </div>
              <h4 className="font-bold text-spontoDark mb-1 text-sm">SOS Support</h4>
              <p className="text-xs text-gray-500">24/7 Priority emergency team.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Graphic Card */}
        <div className="w-full md:w-1/2">
          <div className="bg-gradient-to-br from-pink-50 via-white to-[#e8fbf3] rounded-[40px] p-8 h-[450px] relative shadow-xl border border-white flex items-center justify-center overflow-hidden">
            
            {/* Secure Badge */}
            <div className="absolute top-6 right-6 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-100 flex items-center gap-2">
              <Lock size={14} className="text-primary" />
              <span className="text-[10px] font-bold text-spontoDark uppercase tracking-widest">100% Secure</span>
            </div>

            {/* Central Shield Icon with glow */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-150"></div>
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center shadow-xl relative z-10">
                <ShieldCheck size={64} className="text-primary" strokeWidth={2.5} />
              </div>
            </div>

            {/* Trusted By Floating Card */}
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl p-4 shadow-lg border border-gray-50">
              <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1">Experience</p>
              <p className="text-spontoDark font-extrabold text-sm">Trusted By</p>
              <p className="text-primary font-extrabold text-sm">1000+ Users</p>
            </div>
            
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default WomenSafetySection;
