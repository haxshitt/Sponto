import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqQuestions = [
  { q: "What is Sponto?", a: "Sponto is India’s first 15-minute on-demand mechanic app offering verified, trusted, and trained mechanics at your doorstep with fast, reliable, and 100% transparent service." },
  { q: "Can I book a mechanic at home or at the office?", a: "Yes! Our mechanics will come to your specified location, whether it's your home, office, or stranded on the road." },
  { q: "Can I schedule a service in advance?", a: "Absolutely. You can schedule a service at your preferred date and time through the Sponto app. We’ll remind you and arrive on time." },
  { q: "Can I cancel my booking?", a: "Yes, you can cancel your booking from the app before the mechanic is dispatched. Cancellation fees may apply once the mechanic is on the way." },
  { q: "Can I buy spare parts from the app?", a: "Yes, Sponto offers 100% genuine spare parts with warranty. You can browse and order spare parts directly from the app, delivered and installed by our mechanic." },
  { q: "Are the mechanics verified?", a: "Every mechanic on Sponto goes through strict KYC verification, background checks, and a skills test to ensure quality and safety." },
  { q: "How do I pay?", a: "You can pay via UPI, credit/debit cards, net banking, popular wallets, or cash. All payments are processed securely through the app, and a digital invoice is shared instantly." }
];

const FAQAccordion = ({ item, isLast }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`transition-all duration-300 ${!isLast ? 'border-b border-[#e8fbf3]/50' : ''}`}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="font-semibold text-spontoDark text-[15px]">{item.q}</span>
        <ChevronDown 
          className={`text-gray-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          size={18} 
        />
      </button>
      
      <div 
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">
            {item.a}
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQSection = () => {
  return (
    <section id="faq" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          Help Center
        </div>
        
        <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
          Frequently Asked <span className="text-primary">Questions</span>
        </h2>
        <p className="text-gray-500">
          Got questions? We've got answers. Everything you need to know about Sponto's services.
        </p>
      </div>

      <div className="bg-[#f4fcf8] rounded-3xl overflow-hidden shadow-sm">
        {faqQuestions.map((q, qIdx) => (
          <FAQAccordion key={qIdx} item={q} isLast={qIdx === faqQuestions.length - 1} />
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
