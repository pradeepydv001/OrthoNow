import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

export default function Testimonials() {
  const reviews = [
    {
      name: "Mrs. Meenakshi Sundaram",
      location: "Chennai (Adyar)",
      treatment: "Bilateral Knee Replacement",
      quote: "Before coming to OrthoNow, I couldn't climb stairs or walk 100 meters without severe pain. Dr. Rajesh Kumar recommended robotic knee surgery. The recovery was remarkably quick with their in-house physical therapy. Today, I walk 3 kilometers daily completely pain-free!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Mr. Ranjith Verma",
      location: "Hyderabad (Jubilee Hills)",
      treatment: "ACL Reconstruction & Rehab",
      quote: "I tore my ACL playing cricket and was devastated thinking my sporting days were over. Dr. Ananya Reddy performed a keyhole arthroscopic ligament surgery. The surgery and the post-op rehab at the same clinic got me back to professional condition in just 8 months. Fantastic doctors!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
      name: "Mr. Prakash Hegde",
      location: "Bengaluru (Indiranagar)",
      treatment: "Microdiscectomy for Sciatica",
      quote: "Sciatic back pain made sitting at my IT desk unbearable. I consulted Dr. Vikram Sen at OrthoNow. He suggested a minimally invasive microdiscectomy. I walked out of the hospital the next day, and within a week, I was working pain-free. It saved my career.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">Patient Success Stories</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Hear From Patients Who Walked Away Pain-Free
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Discover how our advanced surgical methods and integrated rehabilitation protocols have helped patients reclaim their active life.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-premium flex flex-col justify-between relative group hover:-translate-y-1 transition-all duration-300"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-6 text-brand-50 hover:text-brand-100 transition-colors duration-300">
                <FaQuoteLeft className="text-4xl" />
              </div>

              {/* Review content */}
              <div className="space-y-4 relative z-10">
                <div className="flex gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="text-slate-550 text-sm leading-relaxed italic">
                  "{rev.quote}"
                </p>
              </div>

              {/* Profile Card */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-50">
                <img 
                  src={rev.image} 
                  alt={rev.name} 
                  className="w-12 h-12 rounded-full object-cover border border-slate-100 shadow-inner"
                />
                <div>
                  <h4 className="font-bold text-navy-950 text-sm leading-snug">{rev.name}</h4>
                  <p className="text-[10px] text-slate-500 font-semibold">{rev.location} • <span className="text-brand-600 font-bold">{rev.treatment}</span></p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
