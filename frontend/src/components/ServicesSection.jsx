import React from 'react';
import { Link } from 'react-router-dom';
import { FaRunning, FaWheelchair, FaBone } from 'react-icons/fa';
import { GiBackPain, GiFootprint } from 'react-icons/gi';
import { MdFitnessCenter } from 'react-icons/md';
import { FiArrowRight } from 'react-icons/fi';

export default function ServicesSection() {
  const services = [
    {
      icon: <FaWheelchair className="text-3xl text-brand-650" />,
      title: "Joint Replacement",
      desc: "Minimally invasive and robotic-guided total knee and hip replacements. Designed for rapid recovery and longevity."
    },
    {
      icon: <FaRunning className="text-3xl text-brand-650" />,
      title: "Sports Medicine & Arthroscopy",
      desc: "Advanced keyhole surgeries for ACL/PCL ligament tears, meniscus injuries, shoulder instability, and tennis elbow."
    },
    {
      icon: <GiBackPain className="text-3xl text-brand-650" />,
      title: "Spine & Scoliosis Care",
      desc: "Microdiscectomies, spinal fusions, and conservative pain management for slip discs, sciatica, and postural pain."
    },
    {
      icon: <FaBone className="text-3xl text-brand-650" />,
      title: "Fracture & Trauma Clinic",
      desc: "24/7 management of simple and complex fractures, joint dislocations, and chronic non-healing bone unions."
    },
    {
      icon: <GiFootprint className="text-3xl text-brand-650" />,
      title: "Pediatric Orthopaedics",
      desc: "Specialized corrections for congenital hip dislocations, clubfoot (CTEV), knock knees, and growth plate injuries."
    },
    {
      icon: <MdFitnessCenter className="text-3xl text-brand-650" />,
      title: "Physiotherapy & Rehab",
      desc: "Dedicated physical therapy suites offering custom strength training, posture re-education, and sports-specific recovery."
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">Our Clinical Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Comprehensive Orthopaedic Treatment Programs
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            From pediatric bone anomalies to complex joint replacements in senior citizens, our clinics offer specialized, expert-driven care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center shadow-inner">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-navy-950 font-sans">{service.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
              <div className="pt-6 border-t border-slate-50 mt-6">
                <Link 
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors group"
                >
                  Book Consultation <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
