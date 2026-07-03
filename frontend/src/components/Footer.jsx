import React from 'react';
import { Link } from 'react-router-dom';
import { FaHospital, FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { trackClickToCall } from '../utils/analytics';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-400 pt-16 pb-8 border-t border-navy-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-navy-900 pb-12">
          
          {/* Company Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-600/20">
                <FaHospital className="text-lg" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white font-sans">Ortho<span className="text-brand-500">Now</span></span>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest -mt-1 font-semibold">Joint & Spine Care</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              OrthoNow is a leading chain of specialized orthopaedic clinics providing state-of-the-art joint replacements, spine surgeries, sports medicine, and rehabilitation across South India.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-brand-600 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-300" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-brand-600 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-300" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-brand-600 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-300" aria-label="LinkedIn"><FaLinkedinIn /></a>
              <a href="#" className="w-9 h-9 rounded-lg bg-navy-900 hover:bg-brand-600 hover:text-white flex items-center justify-center text-slate-400 transition-all duration-300" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/book-appointment" className="hover:text-white transition-colors font-semibold text-brand-400">Book Appointment</Link></li>
              <li><Link to="/patient-guide" className="hover:text-white transition-colors">Patient Guide</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Health Blog</Link></li>
            </ul>
          </div>

          {/* Clinic Pages Matrix */}
          <div className="space-y-4 lg:col-span-2 grid grid-cols-3 gap-4">
            <div className="space-y-3 col-span-3">
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider">Our Clinics</h3>
            </div>
            
            <div className="space-y-2 text-xs">
              <span className="text-slate-500 font-bold block">BENGALURU</span>
              <Link to="/clinics/bengaluru-indiranagar" className="block hover:text-white transition-colors">Indiranagar</Link>
              <Link to="/clinics/bengaluru-jayanagar" className="block hover:text-white transition-colors">Jayanagar</Link>
              <Link to="/clinics/bengaluru-whitefield" className="block hover:text-white transition-colors">Whitefield</Link>
            </div>

            <div className="space-y-2 text-xs">
              <span className="text-slate-500 font-bold block">HYDERABAD</span>
              <Link to="/clinics/hyderabad-gachibowli" className="block hover:text-white transition-colors">Gachibowli</Link>
              <Link to="/clinics/hyderabad-jubilee-hills" className="block hover:text-white transition-colors">Jubilee Hills</Link>
              <Link to="/clinics/hyderabad-secunderabad" className="block hover:text-white transition-colors">Secunderabad</Link>
            </div>

            <div className="space-y-2 text-xs">
              <span className="text-slate-500 font-bold block">CHENNAI</span>
              <Link to="/clinics/chennai-adyar" className="block hover:text-white transition-colors">Adyar</Link>
              <Link to="/clinics/chennai-anna-nagar" className="block hover:text-white transition-colors">Anna Nagar</Link>
              <Link to="/clinics/chennai-omr" className="block hover:text-white transition-colors">OMR</Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center text-center md:text-left">
            <div className="flex items-center gap-1">
              <FiPhone className="text-brand-500" />
              <a href="tel:+918049123000" onClick={() => trackClickToCall('+918049123000', 'footer_helpline')} className="hover:text-white transition-colors">
                +91 80 4912 3000 (Central Helpline)
              </a>
            </div>
            <div className="flex items-center gap-1"><FiMail className="text-brand-500" /> <span>care@orthonow.in</span></div>
          </div>
          <div className="text-center md:text-right">
            <p>&copy; {currentYear} OrthoNow Clinics Chain. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
