import React, { useEffect } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { ArrowRight, Calendar } from 'lucide-react';

const blogData = [
  {
    image: '/blog_monsoon.png',
    badge: 'SAFETY',
    title: 'Why Roadside Assistance is a Must in Monsoon',
    desc: "Rainy roads mean more breakdowns. Here's how Sponto keeps you safe and moving.",
    date: 'Jul 02, 2025'
  },
  {
    image: '/blog_battery.png',
    badge: 'TIPS & TRICKS',
    title: 'Battery Life Hacks Every Rider Should Know',
    desc: "Simple habits that extend the life of your vehicle's battery and save money.",
    date: 'Jun 25, 2025'
  },
  {
    image: '/blog_mechanics.png',
    badge: 'COMMUNITY',
    title: "Behind the Helmet: Meet Sponto's Mechanics",
    desc: "Stories from our KYC-verified professionals who make doorstep service magic happen.",
    date: 'Jun 18, 2025'
  },
  {
    image: '/blog_women.png',
    badge: 'SAFETY',
    title: 'Women on Wheels: Ride Safe, Ride Independent',
    desc: "How Sponto empowers women with verified female mechanics and 24/7 SOS support.",
    date: 'Jun 08, 2025'
  },
  {
    image: '/blog_ev.png',
    badge: 'MAINTENANCE',
    title: 'EV Scooter Maintenance: The Complete Guide',
    desc: "From battery health to brake checks—everything you need to know about EV care.",
    date: 'May 30, 2025'
  }
];

const Blog = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-32 pb-20 px-4 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 mt-8">
          <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-[10px] px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
            Sponto Journal
          </div>
          <h1 className="text-4xl md:text-[56px] font-extrabold text-spontoDark leading-tight mb-6">
            Stories, tips & <span className="text-primary">insights</span>
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Practical how-tos, maintenance tips, and behind-the-scenes stories from our mechanic network.
          </p>
        </div>

        {/* Featured Post */}
        <div className="bg-white border border-gray-100 rounded-[40px] overflow-hidden shadow-sm flex flex-col md:flex-row mb-20 isolate hover:shadow-xl transition-all duration-300 transform-gpu group">
          <div className="md:w-1/2 relative h-72 md:h-auto overflow-hidden">
            <img src="/blog_featured.png" alt="Top 5 Signs Your Bike Needs an Oil Change" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
            <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-[10px] px-3 py-1.5 rounded-full tracking-widest uppercase mb-6 self-start">
              FEATURED • MAINTENANCE
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-spontoDark leading-tight mb-4 group-hover:text-primary transition-colors">
              Top 5 Signs Your Bike Needs an Oil Change
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed text-lg">
              Keep your bike running smooth—spot these early warning signs before engine damage sets in.
            </p>
            <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold mb-8">
              <Calendar size={16} /> Jul 10, 2025
            </div>
            <button className="bg-[#0f172a] text-white px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-[#1e293b] transition-colors self-start shadow-sm">
              Read Article <ArrowRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {blogData.map((blog, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col isolate transform-gpu">
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              
              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-[10px] px-3 py-1.5 rounded-full tracking-widest uppercase mb-4 self-start">
                  {blog.badge}
                </div>
                <h3 className="font-bold text-spontoDark text-xl mb-3 leading-tight group-hover:text-primary transition-colors">{blog.title}</h3>
                <p className="text-gray-500 text-sm mb-6 flex-1 leading-relaxed">{blog.desc}</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-semibold">
                    <Calendar size={14} /> {blog.date}
                  </div>
                  <ArrowRight size={16} strokeWidth={2.5} className="text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
