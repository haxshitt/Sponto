import React from 'react';
import { Clock, Banknote, Headphones, Shield, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: <Clock size={20} />,
    title: "Flexible Hours",
    desc: "You are the boss. Choose your own schedule."
  },
  {
    icon: <Banknote size={20} />,
    title: "Weekly Payouts",
    desc: "Direct bank transfers every week. No delays."
  },
  {
    icon: <Headphones size={20} />,
    title: "24x7 Support",
    desc: "Stuck somewhere? We are always here to help."
  },
  {
    icon: <Shield size={20} />,
    title: "₹5 Lakh Insurance",
    desc: "Complete health coverage for you and your family."
  }
];

const PartnerFeatures = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto text-center">
      
      <div className="inline-block bg-gray-100 text-gray-500 font-bold text-[10px] px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
        Why Partner with Sponto?
      </div>

      <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
        Earn Respect. <br />
        <span className="text-primary">Earn Recognition.</span>
      </h2>

      <p className="text-gray-500 max-w-lg mx-auto mb-16">
        Sponto is an app-based vehicle servicing platform designed to empower mechanics like you.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 text-left">
        {features.map((f, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center mb-6">
              {f.icon}
            </div>
            <h3 className="font-bold text-spontoDark text-lg mb-2">{f.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

      <button className="bg-primary text-white font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 hover:bg-[#0e9f6e] transition-colors shadow-lg">
        Start Your Partnership <ArrowRight size={18} strokeWidth={2.5} />
      </button>

    </section>
  );
};

export default PartnerFeatures;
