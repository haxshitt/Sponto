import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const steps = [
  {
    stepNum: "01",
    title: "APPLICATION",
    subtitle: "Fill the form",
    desc: "Enter your basic details, experience, and preferred working location. It takes less than 2 minutes.",
    perks: ["Quick Application", "Digital Process", "No Paperwork"]
  },
  {
    stepNum: "02",
    title: "VERIFICATION",
    subtitle: "Finish Registration",
    desc: "Complete your KYC verification and attend a quick orientation session (online or offline).",
    perks: ["Instant Verification", "Training Module", "Expert Support"]
  },
  {
    stepNum: "03",
    title: "GO LIVE",
    subtitle: "Start Earning",
    desc: "Go online on the partner app, accept nearby jobs, and start earning from day one.",
    perks: ["Daily Orders", "Weekly Payout", "Full Freedom"]
  }
];

const PartnerProcess = () => {
  return (
    <section className="py-20 px-4 max-w-6xl mx-auto text-center mt-10">
      
      <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-[10px] px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
        Simple Process
      </div>

      <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
        Your Journey to <span className="text-primary">Earnings</span>
      </h2>

      <p className="text-gray-500 max-w-lg mx-auto mb-16">
        We have simplified the process so you can start earning in as little as 24 hours.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
        {steps.map((step, i) => (
          <div key={i} className="bg-white border border-gray-100 rounded-[30px] p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col">
            
            {/* Background Step Number */}
            <div className="absolute top-4 right-4 text-9xl font-extrabold text-gray-50 opacity-50 pointer-events-none select-none z-0">
              {step.stepNum}
            </div>

            <div className="relative z-10 flex-1">
              <p className="text-[10px] font-bold text-primary tracking-widest uppercase mb-2">STEP {step.stepNum}</p>
              <h3 className="text-2xl font-extrabold text-spontoDark mb-1">{step.title}</h3>
              <p className="text-gray-500 text-sm font-medium mb-6">{step.subtitle}</p>
              
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                {step.desc}
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-y-3 gap-x-2 mt-auto pt-6 border-t border-gray-50">
              {step.perks.map((perk, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="text-primary flex-shrink-0" size={14} />
                  <span className="text-xs font-semibold text-spontoDark">{perk}</span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};

export default PartnerProcess;
