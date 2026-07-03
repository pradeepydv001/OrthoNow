import React from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiArrowRight } from 'react-icons/fi';

export default function CTASection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-navy-900 to-navy-950 text-white p-8 md:p-16 shadow-2xl">
          
          {/* Decorative background shapes */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-medical-blue/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl space-y-6 relative z-10">
            <span className="text-brand-400 font-bold text-xs uppercase tracking-wider block">Get Started Today</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Ready to Take the First Step Towards Pain-Free Living?
            </h2>
            <p className="text-slate-350 text-sm md:text-base leading-relaxed">
              Consult with our specialists or download our comprehensive guide detailing preoperative checklists, postoperative rehab programs, and general joint preservation tips.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/book-appointment" 
                className="px-6 py-3.5 bg-brand-600 hover:bg-brand-500 active:scale-95 text-white font-semibold rounded-xl transition-all shadow-md shadow-brand-600/15 text-center flex items-center justify-center gap-2"
              >
                <FiCalendar /> Book Online Appointment
              </Link>
              <Link 
                to="/patient-guide" 
                className="px-6 py-3.5 bg-white/10 hover:bg-white/15 active:scale-95 text-white font-semibold rounded-xl border border-white/20 hover:border-white/30 transition-all text-center flex items-center justify-center gap-2 group"
              >
                Download Patient Guide <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
