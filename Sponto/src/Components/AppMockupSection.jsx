import React from 'react';

const AppMockupSection = () => {
  return (
    <section className="relative w-full max-w-5xl mx-auto pb-24 flex flex-col items-center">
      {/* Phones Wrapper */}
      <div className="relative flex justify-center items-center w-full mb-16">
        {/* Background glow behind phones */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/10 blur-[100px] rounded-full -z-10"></div>
        
        {/* Left abstract phone */}
        <div className="hidden md:block w-[220px] h-[360px] bg-gradient-to-tr from-[#0d9488] to-primary rounded-[40px] shadow-2xl mr-8 md:mr-12 mt-32 transform scale-90 opacity-90 transition-transform hover:-translate-y-2"></div>
        
        {/* Center Phone */}
        <div className="w-[280px] h-[550px] bg-spontoDark rounded-[45px] p-[6px] shadow-2xl shadow-primary/20 z-10 mx-2 md:mx-6">
          {/* Screen */}
          <div className="w-full h-full bg-primary rounded-[40px] overflow-hidden relative flex flex-col p-5">
            {/* Status Bar Mock */}
            <div className="flex justify-between items-center text-white text-[10px] font-bold mb-6">
              <span>9:41</span>
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
              </div>
            </div>
            
            {/* Header Card */}
            <div className="bg-white rounded-3xl p-4 text-center shadow-sm mb-4">
              <h3 className="text-xs font-bold text-spontoDark flex items-center justify-center gap-1">
                Hey, Alec <span className="text-xl">👋</span>
              </h3>
              <p className="text-[10px] text-gray-500 font-semibold mb-3">Gurugram, India</p>
              <div className="bg-gray-50 rounded-full px-3 py-2 text-left text-[10px] text-gray-400">
                Global Search...
              </div>
            </div>

            {/* Offer Banner */}
            <div className="bg-spontoDark text-white rounded-3xl p-5 text-center shadow-md mb-4 flex flex-col items-center">
              <h2 className="text-2xl font-extrabold mb-1">50% OFF</h2>
              <p className="text-[10px] text-gray-300 font-medium mb-2">New offer</p>
              <button className="bg-primary text-white text-[10px] font-bold px-4 py-1.5 rounded-full">
                Explore &rarr;
              </button>
            </div>

            {/* Quick Action Tiles */}
            <div className="mt-2">
              <h4 className="text-white text-center text-xs font-bold mb-3">Quick Action Tiles</h4>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { name: 'General', bg: 'bg-[#bbf7d0]' },
                  { name: 'Engine', bg: 'bg-[#bbf7d0]' },
                  { name: 'Brake', bg: 'bg-[#bbf7d0]' },
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-2 flex flex-col items-center justify-center gap-2 aspect-square">
                    <div className={`w-full h-8 rounded-xl ${item.bg}`}></div>
                    <span className="text-[8px] font-bold text-spontoDark">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right abstract phone */}
        <div className="hidden md:block w-[220px] h-[360px] bg-spontoDark rounded-[40px] shadow-2xl ml-8 md:ml-12 mt-32 transform scale-90 opacity-90 transition-transform hover:-translate-y-2"></div>
      </div>

      {/* Trusted text */}
      <p className="text-[#64748b] font-bold tracking-[0.25em] uppercase text-[10px] md:text-xs">
        TRUSTED BY 1000+ CUSTOMERS
      </p>
    </section>
  );
};

export default AppMockupSection;
