import React from 'react';
import { AlertTriangle, Wrench, Home, Package, ArrowRight } from 'lucide-react';

const features = [
  {
    title: 'Roadside Trouble?',
    desc: 'Stuck on the highway? Don\'t panic. Our emergency team reaches your location in minutes.',
    icon: <AlertTriangle size={24} className="text-white" />,
    iconBg: 'bg-primary'
  },
  {
    title: 'Quick Repair?',
    desc: 'Expert mechanics diagnose and fix issues instantly. No keeping your vehicle in the garage for days.',
    icon: <Wrench size={24} className="text-white" />,
    iconBg: 'bg-primary'
  },
  {
    title: 'No time to go garage?',
    desc: 'We bring the service to your doorstep. Home or Office.',
    icon: <Home size={24} className="text-white" />,
    iconBg: 'bg-primary'
  },
  {
    title: 'Need spare parts?',
    desc: '100% genuine parts with warranty delivered & installed.',
    icon: <Package size={24} className="text-white" />,
    iconBg: 'bg-primary'
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-20 px-4 text-center max-w-6xl mx-auto">
      <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
        Fast & Reliable
      </div>
      
      <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
        Skip the <span className="text-primary">garage chaos</span>
      </h2>
      <p className="text-gray-500 mb-16">
        Book Mechanic. Save Time. Rely on Us.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {features.map((feat, idx) => (
          <div key={idx} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden group isolate">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-[#e8fbf3] rounded-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
            
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-sm ${feat.iconBg}`}>
              {feat.icon}
            </div>
            
            <h3 className="text-xl font-bold text-spontoDark mb-3">
              {feat.title}
            </h3>
            
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              {feat.desc}
            </p>
            
            <button className="text-spontoDark hover:text-primary transition-colors">
              <ArrowRight size={20} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
