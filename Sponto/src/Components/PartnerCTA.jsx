import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

const PartnerCTA = () => {
  return (
    <section className="px-4 py-20 max-w-6xl mx-auto">
      <div className="bg-[#0f172a] rounded-[40px] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 relative overflow-hidden shadow-xl">
        {/* Glow */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="md:w-1/2 relative z-10 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
            Ready to grow <br />
            your <span className="text-primary">business & <br/> income?</span>
          </h2>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Join India's largest network of verified mechanics. <br/> Zero joining fees.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
          <Link to="/partner/register" className="bg-primary text-white font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#0e9f6e] transition-colors shadow-lg w-full sm:w-auto">
            Register Now <ArrowRight size={18} strokeWidth={2.5} />
          </Link>
          <button className="bg-transparent border border-gray-600 text-white font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors w-full sm:w-auto">
            <Download size={18} /> Partner App
          </button>
        </div>
      </div>
    </section>
  );
};

export default PartnerCTA;
