import React from 'react';
import { Clock, Zap, Users, ShieldCheck } from 'lucide-react';

const StatsSection = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto">
      <div className="bg-[#e8fbf3] rounded-[40px] p-6 md:p-16 flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Side: Text */}
        <div className="flex-1 text-left">
          <div className="inline-block bg-white text-primary font-bold text-xs px-4 py-1.5 rounded-full shadow-sm mb-6 tracking-widest uppercase">
            Speed & Efficiency
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold text-spontoDark leading-[1.1] mb-6">
            We value your <br/>
            <span className="text-primary">Time & Trust.</span>
          </h2>
          <p className="text-gray-500 max-w-md leading-relaxed">
            We are the fastest growing mechanic network in India. By optimizing logistics, we ensure you get back on the road in record time.
          </p>
        </div>

        {/* Right Side: Grid of Stats */}
        <div className="flex-1 grid grid-cols-2 gap-4 w-full">
          {/* Card 1 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center transform transition-transform hover:-translate-y-1">
            <div className="w-10 h-10 rounded-full bg-[#e8fbf3] flex items-center justify-center text-primary mb-4">
              <Clock size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-3xl font-extrabold text-spontoDark mb-1">15 min</h3>
            <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Guaranteed Arrival</p>
          </div>
          
          {/* Card 2 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center transform transition-transform hover:-translate-y-1">
             <div className="w-10 h-10 rounded-full bg-[#e8fbf3] flex items-center justify-center text-primary mb-4">
              <Zap size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-3xl font-extrabold text-spontoDark mb-1">20 min</h3>
            <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Avg. Service Time</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center transform transition-transform hover:-translate-y-1">
             <div className="w-10 h-10 rounded-full bg-[#e8fbf3] flex items-center justify-center text-primary mb-4">
              <Users size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-3xl font-extrabold text-spontoDark mb-1">1000+</h3>
            <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Happy Customers</p>
          </div>

          {/* Card 4 */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col justify-center transform transition-transform hover:-translate-y-1">
             <div className="w-10 h-10 rounded-full bg-[#e8fbf3] flex items-center justify-center text-primary mb-4">
              <ShieldCheck size={20} strokeWidth={2.5} />
            </div>
            <h3 className="text-3xl font-extrabold text-spontoDark mb-1">4.9 / 5</h3>
            <p className="text-[10px] font-bold text-gray-400 tracking-wider uppercase">Trust Score</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default StatsSection;
