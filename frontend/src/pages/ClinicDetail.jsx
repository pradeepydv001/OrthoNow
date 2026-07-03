import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getClinicById } from '../api';
import { FiPhone, FiClock, FiMapPin, FiCheck, FiChevronRight, FiCalendar } from 'react-icons/fi';
import { FaHospital, FaUserMd } from 'react-icons/fa';
import { trackClinicPageView, trackClickToCall } from '../utils/analytics';

export default function ClinicDetail() {
  const { id } = useParams();
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClinic = async () => {
      try {
        setLoading(true);
        const data = await getClinicById(id);
        setClinic(data);
        setError(null);
        // Track Clinic Page View with GTM
        trackClinicPageView(data);
      } catch (err) {
        setError(err.message || 'Failed to load clinic details.');
      } finally {
        setLoading(false);
      }
    };
    fetchClinic();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium text-sm">Loading clinic details...</p>
        </div>
      </div>
    );
  }

  if (error || !clinic) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20">
        <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-premium text-center max-w-md w-full">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto text-2xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-navy-950 mb-2">Clinic Not Found</h2>
          <p className="text-slate-500 text-sm mb-6">{error || "The clinic location you are looking for does not exist."}</p>
          <Link to="/" className="btn-primary py-2.5 px-6 text-sm">Return to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 pt-20">
      
      {/* Clinic Header Banner */}
      <div className="relative bg-navy-950 text-white py-16 md:py-24 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img src={clinic.image} alt={clinic.name} className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-transparent z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-500/20 backdrop-blur-xs rounded-full border border-brand-500/30 text-brand-300 text-xs font-bold uppercase tracking-wider">
            <FaHospital className="text-xs" /> {clinic.city} Location
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-none">
            {clinic.name}
          </h1>
          <p className="text-slate-350 text-sm max-w-2xl">
            A premium orthopaedic care unit offering digital diagnosis, specialized trauma handling, and state-of-the-art muscle physical rehabilitation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Details & Doctors */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Overview / Contact Details */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-premium space-y-6">
              <h2 className="text-xl md:text-2xl font-bold text-navy-950 border-b border-slate-100 pb-4">
                Clinic Overview
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-650 flex items-center justify-center flex-shrink-0">
                    <FiMapPin className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Address</h4>
                    <p className="text-sm text-navy-800 leading-snug mt-1">{clinic.address}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-650 flex items-center justify-center flex-shrink-0">
                    <FiClock className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Operating Hours</h4>
                    <p className="text-sm text-navy-800 leading-snug mt-1">{clinic.timings}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-650 flex items-center justify-center flex-shrink-0">
                    <FiPhone className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">Contact Phone</h4>
                    <a href={`tel:${clinic.phone}`} onClick={() => trackClickToCall(clinic.phone, 'clinic_detail_overview')} className="text-sm text-brand-650 hover:underline font-semibold block mt-1">{clinic.phone}</a>
                  </div>
                </div>
              </div>

              {/* Specialties checklist */}
              <div className="pt-6 border-t border-slate-100">
                <h4 className="text-sm font-bold text-navy-900 mb-3">Available Specialties at this Center</h4>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {clinic.specialties.map(spec => (
                    <div key={spec} className="flex items-center gap-1.5 text-slate-600 text-sm">
                      <FiCheck className="text-brand-600 stroke-[3px]" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Doctors at this clinic */}
            <div className="space-y-6">
              <h2 className="text-xl md:text-2xl font-bold text-navy-950">
                Specialists Available at this Center
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {clinic.doctors.map(doc => (
                  <div 
                    key={doc.name} 
                    className="bg-white border border-slate-100 rounded-3xl shadow-premium overflow-hidden flex flex-col justify-between"
                  >
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-4">
                        <img 
                          src={doc.image} 
                          alt={doc.name} 
                          className="w-16 h-16 rounded-full object-cover border border-slate-100 shadow-inner"
                        />
                        <div>
                          <h3 className="font-bold text-navy-950 text-base leading-snug">{doc.name}</h3>
                          <span className="text-[10px] bg-brand-50 text-brand-700 font-bold px-2 py-0.5 rounded uppercase tracking-wider block mt-1 w-max">
                            {doc.specialty}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed">
                        {doc.designation} with over {doc.experience} of dedicated orthopaedic clinical operations.
                      </p>

                      <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-500 flex items-start gap-2">
                        <FiClock className="text-brand-550 text-sm flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold block text-navy-950 mb-0.5">Availability Schedule</span>
                          {doc.availability}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-0">
                      <Link 
                        to="/book-appointment" 
                        state={{ preselectedClinic: clinic.name, preselectedCity: clinic.city, preselectedDoctor: doc.name }}
                        className="btn-primary w-full py-2.5 text-xs"
                      >
                        <FiCalendar /> Book Appointment
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Google Maps & Booking Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Interactive Map card */}
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-premium space-y-4">
              <h3 className="font-bold text-navy-950 text-lg">Location Map</h3>
              <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                {clinic.mapEmbedUrl ? (
                  <iframe 
                    title={`${clinic.name} Location Map`}
                    src={clinic.mapEmbedUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                    No map coordinate available.
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <a 
                  href={`https://maps.google.com/?q=${encodeURIComponent(clinic.address)}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-secondary w-full py-2.5 text-xs"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Quick Contact Sidebar */}
            <div className="bg-gradient-to-b from-brand-600 to-brand-700 rounded-3xl p-6 text-white shadow-lg space-y-4">
              <h3 className="font-bold text-lg leading-tight">Need Urgent Consultation?</h3>
              <p className="text-xs text-brand-100 leading-relaxed">
                Contact our Indiranagar central helpdesk to book emergency fracture management or request priority consulting timings.
              </p>
              <div className="space-y-3 pt-2">
                <a href={`tel:${clinic.phone}`} onClick={() => trackClickToCall(clinic.phone, 'clinic_detail_sidebar')} className="flex items-center gap-3 p-3 bg-white/10 hover:bg-white/15 rounded-xl transition-all cursor-pointer">
                  <FiPhone className="text-lg" />
                  <div>
                    <span className="text-[10px] text-brand-200 block font-bold uppercase tracking-wider">Direct Clinic Call</span>
                    <span className="text-sm font-semibold">{clinic.phone}</span>
                  </div>
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
