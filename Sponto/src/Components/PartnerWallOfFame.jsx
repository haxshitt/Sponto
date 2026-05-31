import React from 'react';
import { ArrowRight } from 'lucide-react';

const wallOfFameData = [
  {
    initials: "RS",
    badge: "4.9 RATING",
    title: "Mechanic of the Month",
    name: "Rahul Sharma",
    city: "GURUGRAM",
    quote: "Sponto doubled my daily bookings in just 3 months."
  },
  {
    initials: "VS",
    badge: "₹45K EARNED",
    title: "Top Earner",
    name: "Vikram Singh",
    city: "GURUGRAM",
    quote: "Financial freedom is real here. The payout is instant."
  },
  {
    initials: "AP",
    badge: "500+ SERVICES",
    title: "Service Champion",
    name: "Amit Patel",
    city: "GURUGRAM",
    quote: "I love the respect I get from customers using the app."
  },
  {
    initials: "PD",
    badge: "100% REVIEWS",
    title: "Customer Favorite",
    name: "Priya Desai",
    city: "GURUGRAM",
    quote: "Quality matters. Sponto helps me focus on doing my best."
  },
  {
    initials: "SK",
    badge: "ZERO INCIDENTS",
    title: "Safety Hero",
    name: "Suresh Kumar",
    city: "GURUGRAM",
    quote: "Safety first. The app's checklists keep me compliant."
  },
  {
    initials: "AR",
    badge: "15 MIN AVG.",
    title: "Quick Responder",
    name: "Arjun Reddy",
    city: "GURUGRAM",
    quote: "Speed is my game. The navigation tech is a lifesaver."
  }
];

const PartnerWallOfFame = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto text-center">
      
      <div className="inline-flex items-center gap-2 bg-[#fffbf0] text-yellow-600 font-bold text-[10px] px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15l-3.5 2.5L10 12l-3.5-2.5h4.5L12 5l1.5 4.5h4.5L14.5 12l1.5 5.5z"></path></svg>
        Wall of Fame
      </div>

      <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4 leading-tight">
        We honor our partners <br />
        <span className="text-primary">annually with certifications</span>
      </h2>

      <p className="text-gray-500 max-w-xl mx-auto mb-16">
        Celebrating the hard work, dedication, and success of our best-performing partners.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {wallOfFameData.map((item, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#e8fbf3] text-primary flex items-center justify-center text-xl font-bold mb-4">
              {item.initials}
            </div>
            
            <div className="text-[10px] font-extrabold text-primary tracking-widest uppercase mb-4">
              {item.badge}
            </div>
            
            <h3 className="font-extrabold text-spontoDark text-lg mb-1">{item.title}</h3>
            <p className="text-sm font-semibold text-gray-700">{item.name}</p>
            <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mb-6">{item.city}</p>
            
            <p className="text-gray-500 text-sm italic">
              "{item.quote}"
            </p>
          </div>
        ))}
      </div>

      <button className="bg-[#0f172a] text-white font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 hover:bg-[#1e293b] transition-colors shadow-lg">
        Join the Hall of Fame <ArrowRight size={18} strokeWidth={2.5} />
      </button>

    </section>
  );
};

export default PartnerWallOfFame;
