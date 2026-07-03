import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiAward, FiActivity, FiUsers } from 'react-icons/fi';

export default function AboutSection() {
  const features = [
    {
      icon: <FiAward className="text-brand-600 text-xl" />,
      title: "Highly Experienced Surgeons",
      desc: "Our team includes board-certified orthopaedic and spine specialists with extensive training from premier global institutes."
    },
    {
      icon: <FiActivity className="text-brand-600 text-xl" />,
      title: "Advanced Robotic Surgeries",
      desc: "We deploy state-of-the-art robotic and minimally invasive techniques for joint replacements, ensuring faster healing."
    },
    {
      icon: <FiUsers className="text-brand-600 text-xl" />,
      title: "Comprehensive Rehabilitation",
      desc: "Each clinic features full-scale physiotherapy units to guide you seamlessly through post-surgical recovery."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column - Visual Grid */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-md aspect-square bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400" 
                    alt="Orthopaedic operation"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3] bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400" 
                    alt="Physiotherapy session"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-md aspect-[3/4] bg-slate-100">
                  <img 
                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" 
                    alt="Clinic consultation"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="bg-brand-600 rounded-2xl p-6 text-white shadow-lg flex flex-col justify-between aspect-square">
                  <span className="text-4xl font-extrabold">10+</span>
                  <div>
                    <h4 className="font-bold text-lg">Years of Trust</h4>
                    <p className="text-xs text-brand-100 leading-normal">Pioneering orthopaedic treatment standards across South India.</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Absolute accent */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-brand-100/50 rounded-full blur-2xl -z-10" />
          </div>

          {/* Right Column - Text Content */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-600 block">About OrthoNow</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight leading-tight">
                Pioneering Bone, Joint, and Spine Excellence Since 2016.
              </h2>
              <p className="text-slate-605 text-base leading-relaxed">
                At OrthoNow, we are dedicated to helping our patients move freely and live active lives. As a specialized chain of boutique orthopaedic clinics, we provide personalized treatment plans that range from non-surgical muscle management to advanced computer-assisted joint surgeries.
              </p>
            </div>

            {/* Feature lists */}
            <div className="space-y-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center shadow-sm">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-navy-950 mb-1">{feature.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-x-8 gap-y-4">
              <div className="flex items-center gap-2 text-navy-950 font-semibold text-sm">
                <FiCheckCircle className="text-brand-600" />
                <span>NABH Standard Clinics</span>
              </div>
              <div className="flex items-center gap-2 text-navy-950 font-semibold text-sm">
                <FiCheckCircle className="text-brand-600" />
                <span>State-of-the-Art Rehab</span>
              </div>
              <div className="flex items-center gap-2 text-navy-950 font-semibold text-sm">
                <FiCheckCircle className="text-brand-600" />
                <span>Insurance Friendly cashless network</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
