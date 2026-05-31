import React from 'react';
import { Wrench, Users, Star, MapPin } from 'lucide-react';

const stats = [
  { icon: <Wrench size={20} />, value: "87k+", label: "VEHICLES SERVICED" },
  { icon: <Users size={20} />, value: "583+", label: "ACTIVE PARTNERS" },
  { icon: <Star size={20} />, value: "4.8/5", label: "PARTNER RATING" },
  { icon: <MapPin size={20} />, value: "6+", label: "CITIES LIVE" }
];

const PartnerStats = () => {
  return (
    <section className="py-10 px-4 max-w-6xl mx-auto text-center">
      
      <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-[10px] px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
        Growth & Scale
      </div>

      <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
        Designed for <br />
        <span className="text-primary">Maximum Efficiency.</span>
      </h2>

      <p className="text-gray-500 max-w-lg mx-auto mb-16">
        Our platform minimizes travel and maximizes your wrench time. Join a network that brings the customers directly to you.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm flex flex-col items-start hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-10 h-10 rounded-full bg-[#e8fbf3] text-primary flex items-center justify-center mb-6">
              {stat.icon}
            </div>
            <h3 className="text-3xl font-extrabold text-spontoDark mb-2">{stat.value}</h3>
            <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">{stat.label}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default PartnerStats;
