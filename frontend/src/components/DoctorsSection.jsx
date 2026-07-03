import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiMapPin, FiClock } from 'react-icons/fi';
import { FaUserMd } from 'react-icons/fa';

const DOCTORS = [
  {
    name: "Dr. Rajesh Kumar",
    designation: "Senior Consultant Orthopaedic Surgeon",
    experience: "18 Years",
    specialty: "Joint Replacement",
    cities: ["Bengaluru", "Hyderabad", "Chennai"],
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300",
    availability: "Mon, Wed, Fri (10:00 AM - 01:00 PM)",
    details: "Specializes in robotic knee reconstruction, total hip replacements, and partial knee resurfacing."
  },
  {
    name: "Dr. Ananya Reddy",
    designation: "Consultant Arthroscopy Specialist",
    experience: "12 Years",
    specialty: "Sports Medicine",
    cities: ["Bengaluru", "Hyderabad", "Chennai"],
    image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=300",
    availability: "Tue, Thu, Sat (02:00 PM - 05:00 PM)",
    details: "Expert in keyhole surgeries for ACL/PCL reconstructions, rotator cuff repairs, and shoulder labrum tear corrections."
  },
  {
    name: "Dr. Vikram Sen",
    designation: "Chief Spine Surgeon",
    experience: "15 Years",
    specialty: "Spine Care",
    cities: ["Bengaluru", "Hyderabad", "Chennai"],
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300",
    availability: "Mon to Sat (09:00 AM - 12:00 PM)",
    details: "Expert in minimally invasive spinal fusions, microdiscectomies for slip discs, and corrective surgeries for scoliosis."
  },
  {
    name: "Dr. Shalini Prasad",
    designation: "Consultant Pediatric Orthopaedic Surgeon",
    experience: "10 Years",
    specialty: "Pediatric Ortho",
    cities: ["Bengaluru", "Hyderabad", "Chennai"],
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=300",
    availability: "Tue, Thu, Sat (04:00 PM - 07:00 PM)",
    details: "Dedicated to correcting CTEV (Clubfoot), developmental hip dysplasias, knock-knees, and growth plate fractures in children."
  },
  {
    name: "Dr. Ramesh Naidu",
    designation: "Senior Consultant Trauma Surgeon",
    experience: "20 Years",
    specialty: "Trauma & Fractures",
    cities: ["Bengaluru", "Hyderabad", "Chennai"],
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300",
    availability: "Mon to Sat (03:00 PM - 06:00 PM)",
    details: "Specializes in managing high-velocity road traffic accidents, pelvic acetabular fractures, and non-healing bone unions."
  },
  {
    name: "Dr. K. Karthik",
    designation: "Head Physiotherapist",
    experience: "8 Years",
    specialty: "Physiotherapy",
    cities: ["Bengaluru", "Hyderabad", "Chennai"],
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=300",
    availability: "Mon to Sat (08:30 AM - 12:30 PM, 04:00 PM - 08:00 PM)",
    details: "Focused on post-surgical joint replacement mobilizations, sports injury rehab, posture corrections, and dry needling."
  }
];

export default function DoctorsSection() {
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesCity = selectedCity === 'All' || doc.cities.includes(selectedCity);
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchesCity && matchesSpecialty;
  });

  const cities = ['All', 'Bengaluru', 'Hyderabad', 'Chennai'];
  const specialties = [
    { label: 'All Specialties', value: 'All' },
    { label: 'Joint Replacement', value: 'Joint Replacement' },
    { label: 'Sports Medicine', value: 'Sports Medicine' },
    { label: 'Spine Care', value: 'Spine Care' },
    { label: 'Trauma & Fractures', value: 'Trauma & Fractures' },
    { label: 'Pediatric Ortho', value: 'Pediatric Ortho' },
    { label: 'Physiotherapy', value: 'Physiotherapy' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">Meet Our Specialists</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-950 tracking-tight">
            Consult the Leading Orthopaedic Minds
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Our medical board consists of highly qualified surgeons and therapists dedicated to clinical excellence and personalized rehabilitation.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 mb-12 flex flex-col md:flex-row gap-6 justify-between items-center shadow-sm">
          {/* City Filter */}
          <div className="w-full md:w-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Filter by City</span>
            <div className="flex flex-wrap gap-2">
              {cities.map(city => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all ${
                    selectedCity === city 
                      ? 'bg-brand-600 text-white shadow-md shadow-brand-600/10' 
                      : 'bg-white hover:bg-slate-100 text-navy-700 border border-slate-200'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {/* Specialty Filter */}
          <div className="w-full md:w-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">Filter by Specialty</span>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full md:w-64 px-4 py-2.5 text-sm font-semibold bg-white border border-slate-200 rounded-xl text-navy-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              {specialties.map(spec => (
                <option key={spec.value} value={spec.value}>{spec.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctors Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredDoctors.map(doc => (
              <motion.div
                layout
                key={doc.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Doctor Image and Specialty Tag */}
                  <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                    <img 
                      src={doc.image} 
                      alt={doc.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-brand-600/90 backdrop-blur-xs text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1.5">
                      <FaUserMd />
                      <span>{doc.specialty}</span>
                    </div>
                  </div>

                  {/* Doctor Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-navy-950">{doc.name}</h3>
                      <p className="text-xs font-bold text-slate-450 uppercase tracking-wide mt-0.5">{doc.designation}</p>
                    </div>
                    
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {doc.details}
                    </p>

                    <div className="space-y-2 pt-2 text-xs border-t border-slate-50">
                      <div className="flex items-center gap-2 text-slate-500">
                        <FiMapPin className="text-brand-500 text-sm flex-shrink-0" />
                        <span>Experience: {doc.experience}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500">
                        <FiClock className="text-brand-500 text-sm flex-shrink-0" />
                        <span className="truncate">{doc.availability}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Book Action */}
                <div className="p-6 pt-0">
                  <Link 
                    to="/book-appointment" 
                    state={{ preselectedDoctor: doc.name }}
                    className="btn-secondary w-full py-2.5 text-sm"
                  >
                    <FiCalendar className="text-brand-500" /> Book Consultation
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-16 bg-slate-50 border border-dashed border-slate-200 rounded-3xl">
            <p className="text-slate-500">No specialists found matching the selected filters.</p>
            <button 
              onClick={() => { setSelectedCity('All'); setSelectedSpecialty('All'); }}
              className="text-brand-600 font-bold text-sm mt-2 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
