import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiChevronDown, FiCalendar, FiPhone } from 'react-icons/fi';
import { FaHospital } from 'react-icons/fa';
import { trackClickToCall } from '../utils/analytics';

const CITIES = {
  Bengaluru: [
    { name: 'Indiranagar', path: '/clinics/bengaluru-indiranagar' },
    { name: 'Jayanagar', path: '/clinics/bengaluru-jayanagar' },
    { name: 'Whitefield', path: '/clinics/bengaluru-whitefield' }
  ],
  Hyderabad: [
    { name: 'Gachibowli', path: '/clinics/hyderabad-gachibowli' },
    { name: 'Jubilee Hills', path: '/clinics/hyderabad-jubilee-hills' },
    { name: 'Secunderabad', path: '/clinics/hyderabad-secunderabad' }
  ],
  Chennai: [
    { name: 'Adyar', path: '/clinics/chennai-adyar' },
    { name: 'Anna Nagar', path: '/clinics/chennai-anna-nagar' },
    { name: 'OMR', path: '/clinics/chennai-omr' }
  ]
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Close menus on page change
  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [location]);

  // Add shadow when scrolled
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-600/20 group-hover:scale-105 transition-all duration-300">
              <FaHospital className="text-lg" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-navy-950 font-sans group-hover:text-brand-600 transition-colors duration-300">Ortho<span className="text-brand-600">Now</span></span>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest -mt-1 font-semibold">Joint & Spine Care</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/" className={`font-medium hover:text-brand-600 transition-colors ${
              location.pathname === '/' ? 'text-brand-600' : 'text-navy-700'
            }`}>
              Home
            </Link>

            {/* Clinics Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
                className="flex items-center gap-1 font-medium text-navy-700 hover:text-brand-600 transition-colors py-2"
              >
                Clinics <FiChevronDown className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.15 }}
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                    className="absolute left-1/2 -translate-x-1/2 mt-1 w-[560px] bg-white border border-slate-100 rounded-2xl shadow-xl p-6 grid grid-cols-3 gap-6"
                  >
                    {Object.entries(CITIES).map(([city, clinics]) => (
                      <div key={city} className="space-y-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block border-b border-slate-100 pb-1">
                          {city}
                        </span>
                        <ul className="space-y-2">
                          {clinics.map(clinic => (
                            <li key={clinic.path}>
                              <Link 
                                to={clinic.path}
                                className={`text-sm block py-1 hover:text-brand-600 transition-all hover:translate-x-1 ${
                                  location.pathname === clinic.path ? 'text-brand-600 font-semibold' : 'text-navy-600'
                                }`}
                              >
                                {clinic.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/patient-guide" className={`font-medium hover:text-brand-600 transition-colors ${
              location.pathname === '/patient-guide' ? 'text-brand-600' : 'text-navy-700'
            }`}>
              Patient Guide
            </Link>

            <Link to="/blog" className={`font-medium hover:text-brand-600 transition-colors ${
              location.pathname.startsWith('/blog') ? 'text-brand-600' : 'text-navy-700'
            }`}>
              Blog
            </Link>
          </div>

          {/* Call-to-actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+918049123000" onClick={() => trackClickToCall('+918049123000', 'navbar_desktop')} className="flex items-center gap-2 text-navy-700 hover:text-brand-600 font-semibold transition-colors duration-200">
              <FiPhone className="text-brand-600" />
              <span>+91 80 4912 3000</span>
            </a>
            <Link to="/book-appointment" className="btn-primary py-2 px-5 text-sm">
              <FiCalendar /> Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-4">
            <a href="tel:+918049123000" onClick={() => trackClickToCall('+918049123000', 'navbar_mobile')} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-navy-750 hover:bg-brand-50 hover:text-brand-600 transition-colors">
              <FiPhone />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-navy-750 hover:bg-brand-50 hover:text-brand-600 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-100 overflow-hidden shadow-inner"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <Link to="/" className="block py-2 text-base font-semibold border-b border-slate-50 text-navy-800">
                Home
              </Link>
              
              {/* Mobile Clinics section */}
              <div className="py-2 border-b border-slate-50">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Our Clinics</p>
                <div className="space-y-4 pl-2">
                  {Object.entries(CITIES).map(([city, clinics]) => (
                    <div key={city} className="space-y-1">
                      <span className="text-xs font-bold text-navy-900">{city}</span>
                      <div className="grid grid-cols-2 gap-2 pl-2">
                        {clinics.map(clinic => (
                          <Link 
                            key={clinic.path}
                            to={clinic.path} 
                            className="text-sm text-slate-650 hover:text-brand-600"
                          >
                            {clinic.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/patient-guide" className="block py-2 text-base font-semibold border-b border-slate-50 text-navy-800">
                Patient Guide
              </Link>

              <Link to="/blog" className="block py-2 text-base font-semibold border-b border-slate-50 text-navy-800">
                Blog
              </Link>

              <div className="pt-2 flex flex-col gap-3">
                <Link to="/book-appointment" className="btn-primary w-full py-3">
                  <FiCalendar /> Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
