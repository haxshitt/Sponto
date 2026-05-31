import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const PartnerNavbar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100">
      <nav className="relative max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        
        {/* Back Link */}
        <Link to="/" className="flex items-center gap-2 text-spontoDark font-semibold text-sm hover:text-primary transition-colors">
          <ArrowLeft size={16} />
          <span className="hidden md:inline">Back to Customer Site</span>
        </Link>

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold text-primary leading-none">Sponto</span>
          <span className="text-[9px] font-bold text-gray-500 tracking-[0.2em] uppercase mt-1">For Partners</span>
        </div>

        {/* Register Button */}
        <Link to="/partner/register" className="bg-[#0f172a] text-white px-5 md:px-6 py-2 md:py-2.5 rounded-full text-sm font-semibold hover:bg-[#1e293b] transition-colors">
          <span className="md:hidden">Register</span>
          <span className="hidden md:inline">Register Now</span>
        </Link>

      </nav>
    </div>
  );
};

export default PartnerNavbar;
