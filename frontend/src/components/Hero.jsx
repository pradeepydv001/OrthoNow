import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiArrowRight, FiShield } from 'react-icons/fi';
import { FaUserMd, FaSmile, FaMapMarkerAlt, FaHospital } from 'react-icons/fa';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    }
  };

  return (
    <div className="relative min-h-[90vh] flex items-center pt-24 hero-gradient overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute top-20 right-0 w-[45vw] h-[45vw] bg-brand-200/20 rounded-full blur-[100px] -z-10 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-10 left-10 w-[30vw] h-[30vw] bg-medical-blue/5 rounded-full blur-[80px] -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-semibold shadow-sm"
            >
              <FiShield className="text-brand-600" />
              <span>South India's Trusted Orthopaedic Chain</span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-navy-950 font-sans leading-[1.1] tracking-tight"
            >
              Restore Your Mobility. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-700">
                Live Pain-Free.
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Get world-class orthopaedic care at OrthoNow. Nine advanced clinics across Bengaluru, Hyderabad, and Chennai, specializing in robotic joint replacements, sports injury rehab, and spine care.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <Link to="/book-appointment" className="btn-primary w-full sm:w-auto py-4 px-8 text-base">
                <FiCalendar className="text-lg" /> Book Appointment
              </Link>
              <Link to="/patient-guide" className="btn-secondary w-full sm:w-auto py-4 px-8 text-base group">
                Download Free Guide <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200/60 max-w-md mx-auto lg:mx-0"
            >
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 text-brand-600 font-bold text-2xl sm:text-3xl">
                  <FaHospital className="text-lg text-brand-500 hidden sm:inline" /> 9+
                </div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Clinics Chain</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 text-brand-600 font-bold text-2xl sm:text-3xl">
                  <FaUserMd className="text-lg text-brand-500 hidden sm:inline" /> 50+
                </div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Specialists</p>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 text-brand-600 font-bold text-2xl sm:text-3xl">
                  <FaSmile className="text-lg text-brand-500 hidden sm:inline" /> 99%
                </div>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Satisfied Patients</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Hero Visual Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: 'spring', duration: 1.2, bounce: 0.1 }}
            className="lg:col-span-5 relative"
          >
            {/* Visual Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                alt="OrthoNow Clinic consultation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
              
              {/* Location Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-navy-950 text-sm">Find a Clinic Near You</h4>
                  <p className="text-xs text-slate-500">Bengaluru • Hyderabad • Chennai</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                  <FaMapMarkerAlt />
                </div>
              </div>
            </div>
            
            {/* Decorative Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 bg-white rounded-2xl p-4 shadow-xl border border-slate-100 hidden sm:flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <h4 className="font-bold text-xs text-navy-950">NABH Accredited</h4>
                <p className="text-[10px] text-slate-500">Highest safety standards</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
