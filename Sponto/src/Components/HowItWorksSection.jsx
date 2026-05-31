import React from 'react';

const steps = [
  {
    step: 'STEP 01',
    title: 'OPEN APP',
    description: 'Need help now? Get a Sponto expert at your doorstep in just 15 minutes. Prefer a later time? Schedule what works best for you.',
    bgColor: 'bg-[#e8fbf3]',
    badgeColor: 'bg-[#22c55e]',
    imgSrc: '/Screenshot_2026-05-31-13-54-52-432_com.sponto.jpg'
  },
  {
    step: 'STEP 02',
    title: 'SELECT VEHICLE',
    description: 'Choose your vehicle and get customized service options instantly.',
    bgColor: 'bg-[#f0f4f8]',
    badgeColor: 'bg-[#0B192C]',
    imgSrc: '/IMG-20260531-WA0036.jpg'
  },
  {
    step: 'STEP 03',
    title: 'CHOOSE SERVICE',
    description: 'Select from a wide range of services—oil change, general repair, or emergency breakdown support.',
    bgColor: 'bg-[#fef3c7]',
    badgeColor: 'bg-[#f59e0b]',
    imgSrc: '/Screenshot_2026-05-31-13-51-57-728_com.sponto.jpg'
  },
  {
    step: 'STEP 04',
    title: 'MECHANIC ARRIVES',
    description: 'Our experts reach at your location. Share the OTP to start the service and enjoy a smooth experience.',
    bgColor: 'bg-[#fee2e2]',
    badgeColor: 'bg-[#f43f5e]',
    imgSrc: '/IMG-20260531-WA0039.jpg'
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 px-4 text-center max-w-6xl mx-auto relative">
      <div className="inline-block bg-primary/10 text-primary font-bold text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
        Simple Process
      </div>
      
      <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
        How <span className="text-primary">Sponto</span> Works?
      </h2>
      <p className="text-gray-500 mb-16">
        Your vehicle service, simplified in <span className="font-semibold text-spontoDark">4 steps.</span>
      </p>

      <div className="relative max-w-5xl mx-auto flex flex-col gap-10 pb-20">
        {steps.map((s, i) => (
          <div 
            key={i} 
            className="sticky bg-white rounded-[40px] shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border border-gray-100 p-6 flex flex-col md:flex-row items-center w-full transition-all"
            style={{ top: `calc(90px + ${i * 30}px)` }}
          >
            {/* Left side: Graphic */}
            <div className={`w-full md:w-1/2 rounded-2xl p-6 md:p-8 flex justify-center items-center h-auto min-h-[350px] md:min-h-[420px] ${s.bgColor}`}>
              <div className="w-[180px] md:w-[200px] lg:w-[220px] rounded-[2rem] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-[6px] border-white transform hover:-translate-y-3 hover:scale-[1.02] transition-all duration-700 ease-out bg-white">
                <img src={s.imgSrc} alt={s.title} className="w-full h-auto object-cover" />
              </div>
            </div>

            {/* Right side: Text details */}
            <div className="w-full md:w-1/2 p-6 md:p-8 text-left">
              <div className={`inline-block text-white font-bold text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest ${s.badgeColor}`}>
                {s.step}
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-spontoDark mb-4 uppercase leading-tight">
                {s.title}
              </h3>
              <p className="text-gray-500 text-lg leading-relaxed">
                {s.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorksSection;
