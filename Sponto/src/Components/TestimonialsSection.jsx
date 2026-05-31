import React from 'react';
import { Quote } from 'lucide-react';

const testimonialsRow1 = [
  { text: "Highly professional staff. They wore uniforms and brought their own tools. Very impressed.", name: "Amit Patel", city: "GURUGRAM", initials: "AP" },
  { text: "Amazing service! The mechanic arrived in just 25 minutes and fixed my car right at my doorstep.", name: "Priya Sharma", city: "GURUGRAM", initials: "PS" },
  { text: "As a woman traveling alone, I always felt unsafe calling random mechanics. Sponto's verified female mechanic option gives me peace of mind.", name: "Anita Desai", city: "GURUGRAM", initials: "AD" },
  { text: "I was stuck on the highway with a flat tire. Sponto's emergency service was a lifesaver.", name: "Rajesh Kumar", city: "GURUGRAM", initials: "RK" },
  { text: "No hidden charges, exactly as promised. The digital invoice was sent instantly.", name: "Sarah Jenkins", city: "GURUGRAM", initials: "SJ" },
];

const testimonialsRow2 = [
  { text: "The app interface is so easy to use. I booked a general service for my bike, and the mechanic did a fantastic job.", name: "Vikram Singh", city: "GURUGRAM", initials: "VS" },
  { text: "I highly recommend Sponto to anyone who values their time. The 15-minute promise is real!", name: "Neha Gupta", city: "GURUGRAM", initials: "NG" },
  { text: "Great transparency in pricing. I knew exactly what I was paying for before the mechanic even arrived.", name: "Rahul Verma", city: "GURUGRAM", initials: "RV" },
  { text: "The SOS feature is brilliant. Had a breakdown at 2 AM and the team reached me in no time.", name: "Sneha Reddy", city: "GURUGRAM", initials: "SR" },
  { text: "Genuine spare parts and a 7-day warranty. What more could you ask for? Excellent service.", name: "Manish Tiwari", city: "GURUGRAM", initials: "MT" },
];

const TestimonialCard = ({ testimonial }) => (
  <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm min-w-[320px] max-w-[320px] flex flex-col justify-between mx-3 h-[220px]">
    <div>
      <Quote className="text-primary mb-3" size={20} strokeWidth={2.5} />
      <p className="text-gray-500 mb-4 text-sm leading-relaxed line-clamp-3">"{testimonial.text}"</p>
    </div>
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-[#e8fbf3] text-primary font-bold flex items-center justify-center text-xs">
        {testimonial.initials}
      </div>
      <div>
        <h4 className="font-bold text-spontoDark text-xs">{testimonial.name}</h4>
        <p className="text-gray-400 text-[10px] font-semibold tracking-widest uppercase">{testimonial.city}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="text-center max-w-6xl mx-auto px-4 mb-16">
        <div className="inline-block bg-[#e8fbf3] text-primary font-bold text-xs px-4 py-1.5 rounded-full mb-6 tracking-widest uppercase">
          Loved By India
        </div>
        
        <h2 className="text-4xl md:text-5xl font-extrabold text-spontoDark mb-4">
          Trusted by 1000+ <span className="text-primary">Happy Owners</span>
        </h2>
        <p className="text-gray-500">
          Real stories. Real people. Real reliability.
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden pb-12 flex flex-col gap-6 group">
        {/* Left and Right White Gradients */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 md:w-64 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 md:w-64 bg-gradient-to-l from-white to-transparent z-10"></div>

        {/* Row 1: Right to Left */}
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {/* Repeat exactly once for seamless infinite loop (50% translation matches exactly 1 array length) */}
          {[...testimonialsRow1, ...testimonialsRow1].map((t, i) => (
            <TestimonialCard key={`r1-${i}`} testimonial={t} />
          ))}
        </div>

        {/* Row 2: Left to Right */}
        <div className="flex w-max animate-marquee-reverse group-hover:[animation-play-state:paused] -ml-20">
          {/* Repeat exactly once for seamless infinite loop */}
          {[...testimonialsRow2, ...testimonialsRow2].map((t, i) => (
            <TestimonialCard key={`r2-${i}`} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
