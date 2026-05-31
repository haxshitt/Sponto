import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Wrench, Menu, X } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const getLinkClass = (path) => {
    return location.pathname === path 
      ? "text-primary font-bold" 
      : "hover:text-primary transition-colors text-gray-600 font-semibold";
  };

  const getMobileLinkClass = (path) => {
    return location.pathname === path 
      ? "bg-[#e8fbf3] text-primary font-bold px-4 py-3 rounded-xl block w-full text-left" 
      : "hover:bg-gray-50 transition-colors text-[#0f172a] font-semibold px-4 py-3 rounded-xl block w-full text-left";
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
  };

  const handleServicesClick = (e) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const element = document.getElementById("services");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate("/", { state: { scrollToSection: "services" } });
    }
  };

  const handleHomeClickMobile = (e) => {
    handleHomeClick(e);
    setIsMobileMenuOpen(false);
  };

  const handleServicesClickMobile = (e) => {
    handleServicesClick(e);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center w-full px-4">
        <nav className="bg-white/95 backdrop-blur-md shadow-sm border border-gray-100 rounded-full py-3 px-6 md:px-8 flex items-center justify-between w-full max-w-3xl relative z-50">
          
          {/* Mobile Menu Button - Left */}
          <button 
            className="md:hidden text-gray-700 hover:text-primary transition-colors flex-shrink-0"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Links - Left */}
          <div className="hidden md:flex items-center gap-8 text-sm flex-1">
            <Link to="/" onClick={handleHomeClick} className={getLinkClass('/')}>Home</Link>
            <a href="#services" onClick={handleServicesClick} className={getLinkClass('/services')}>Services</a>
            <Link to="/blog" className={getLinkClass('/blog')}>Blog</Link>
          </div>

          {/* Logo - Center */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center">
            <Link to="/" onClick={handleHomeClick} className="text-2xl font-extrabold text-primary tracking-tight hover:opacity-90 transition-opacity">Sponto</Link>
          </div>

          {/* CTA / Partner Icon - Right */}
          <div className="flex justify-end flex-shrink-0 md:flex-1">
            <Link to="/partner" className="bg-[#0f172a] text-white flex items-center gap-2 px-3 py-2 md:px-5 md:py-2.5 rounded-full text-sm font-semibold hover:bg-[#1e293b] transition-colors pointer-events-auto">
              <Wrench size={16} className="text-primary" />
              <span className="hidden md:inline">Partner</span>
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile Dropdown Overlay */}
      <div 
        className={`fixed inset-0 z-[40] transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-transparent" onClick={() => setIsMobileMenuOpen(false)}></div>
        
        {/* Dropdown Menu */}
        <div 
          className={`absolute top-24 left-4 right-4 bg-white rounded-3xl shadow-2xl p-4 flex flex-col transition-all duration-300 ease-out origin-top border border-gray-100 ${
            isMobileMenuOpen ? 'scale-y-100 opacity-100 translate-y-0' : 'scale-y-95 opacity-0 -translate-y-4'
          }`}
        >
          <div className="flex flex-col gap-1 text-lg font-medium text-left">
            <Link to="/" className={getMobileLinkClass('/')} onClick={handleHomeClickMobile}>Home</Link>
            <a href="#services" className={getMobileLinkClass('/services')} onClick={handleServicesClickMobile}>Services</a>
            <Link to="/blog" className={getMobileLinkClass('/blog')} onClick={() => setIsMobileMenuOpen(false)}>Blog</Link>
            <Link to="/partner" className={getMobileLinkClass('/partner')} onClick={() => setIsMobileMenuOpen(false)}>Become a Partner</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
