import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const PartnerSimulator = () => {
  const [hours, setHours] = useState(8);

  // 4h = 15000, 12h = 45000. 
  // Formula: 15000 + ((hours - 4) / 8) * 30000
  const income = 15000 + ((hours - 4) / 8) * 30000;

  return (
    <section className="py-20 px-4 max-w-5xl mx-auto bg-spontoLight rounded-[40px] border border-green-50 mb-20">
      
      <div className="text-center mb-16">
        <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-[10px] px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          Earnings Simulator
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
          Estimate Your Income
        </h2>
        <p className="text-gray-500 max-w-lg mx-auto">
          High volume, low downtime. See how much you can earn based on our optimized job flow.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-6 max-w-4xl mx-auto items-stretch">
        
        {/* Slider Card */}
        <div className="bg-white rounded-3xl p-10 flex-1 border border-gray-100 shadow-sm flex flex-col justify-center">
          <p className="font-bold text-spontoDark mb-8">
            Working <span className="text-primary">{hours} Hours</span> / Day
          </p>

          <input 
            type="range" 
            min="4" 
            max="12" 
            step="1"
            value={hours}
            onChange={(e) => setHours(parseInt(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-primary mb-4"
            style={{
              background: `linear-gradient(to right, #00A651 ${(hours - 4) / 8 * 100}%, #e5e7eb ${(hours - 4) / 8 * 100}%)`
            }}
          />

          <div className="flex justify-between text-xs font-semibold text-gray-400">
            <span>Part Time (4h)</span>
            <span>Full Time (12h)</span>
          </div>
        </div>

        {/* Output Card */}
        <div className="bg-spontoDark rounded-3xl p-10 flex-1 flex flex-col justify-center relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full"></div>
          
          <p className="text-[10px] font-bold text-primary tracking-widest uppercase mb-4 relative z-10">
            Potential Monthly Income
          </p>
          <p className="text-5xl font-extrabold text-primary mb-8 relative z-10 tracking-tight">
            ₹{income.toLocaleString()}
          </p>

          <button className="bg-primary text-white font-bold px-6 py-3 rounded-full inline-flex items-center justify-center gap-2 hover:bg-[#0e9f6e] transition-colors self-start relative z-10">
            Start Earning Now <ArrowRight size={16} strokeWidth={2.5} />
          </button>
        </div>

      </div>

    </section>
  );
};

export default PartnerSimulator;
