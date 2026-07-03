import React, { useState } from 'react';
import { submitPatientGuide } from '../api';
import { FiDownload, FiCheckCircle, FiUser, FiPhone, FiAlertCircle } from 'react-icons/fi';
import { FaBookOpen } from 'react-icons/fa';
import { trackPatientGuideFormStart, trackPatientGuideFormSubmit, trackPatientGuidePDFDownload } from '../utils/analytics';

export default function PatientGuide() {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [hasStartedForm, setHasStartedForm] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg('');
    if (!hasStartedForm) {
      setHasStartedForm(true);
      // Track GTM patient guide form start
      trackPatientGuideFormStart();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name.trim()) {
      setErrorMsg('Please enter your name.');
      trackPatientGuideFormSubmit('error', 'Please enter your name.');
      return;
    }
    if (!/^\+?[0-9\s-]{10,15}$/.test(formData.phone)) {
      setErrorMsg('Please enter a valid 10-15 digit phone number.');
      trackPatientGuideFormSubmit('error', 'Please enter a valid 10-15 digit phone number.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg('');
      const response = await submitPatientGuide(formData);
      
      if (response.success) {
        setSuccess(true);
        // Track GTM patient guide form submit success
        trackPatientGuideFormSubmit('success');
        // Trigger programmatic download of mock PDF (automatic)
        triggerDownload('automatic');
      } else {
        const errorText = response.message || 'Something went wrong. Please try again.';
        setErrorMsg(errorText);
        trackPatientGuideFormSubmit('error', errorText);
      }
    } catch (err) {
      setErrorMsg('Network error. Failed to submit form.');
      trackPatientGuideFormSubmit('error', 'Network error. Failed to submit form.');
    } finally {
      setSubmitting(false);
    }
  };

  const triggerDownload = (triggerType = 'automatic') => {
    // Track GTM patient guide PDF download event
    trackPatientGuidePDFDownload(triggerType);
    const link = document.createElement('a');
    link.href = '/assets/orthonow_patient_guide.pdf';
    link.download = 'OrthoNow_Patient_Guide.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const guideHighlights = [
    "Pre-surgical checklists (what to bring, fasting instructions)",
    "Post-surgical recovery timelines & milestone checklists",
    "Home safety adjustments (preventing slips, toilet raising)",
    "Easy joint mobility exercises to perform in the early recovery weeks",
    "Pain management guidelines & when to call your clinic"
  ];

  return (
    <div className="bg-slate-50 pt-24 pb-20 min-h-[85vh] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Info Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 border border-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider rounded-full">
              <FaBookOpen /> Patient Support Portal
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-950 tracking-tight leading-tight">
              Get Our Complete Joint Recovery Guide for Free
            </h1>
            <p className="text-slate-650 text-sm sm:text-base leading-relaxed max-w-xl">
              Preparing for joint replacement or ligament surgery can feel overwhelming. Our senior orthopaedic doctors compiled this guide to help you transition smoothly from surgery to full movement rehab.
            </p>

            <div className="space-y-3 pt-2">
              <h3 className="font-bold text-navy-950 text-sm uppercase tracking-wider">What's Inside the Guide:</h3>
              <ul className="space-y-2.5">
                {guideHighlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-slate-600 text-sm">
                    <FiCheckCircle className="text-brand-600 mt-0.5 flex-shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Lead Form Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-premium relative overflow-hidden">
              
              {/* Top Accent */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-500 to-brand-700" />

              {!success ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="text-xl font-bold text-navy-950">Download the Guide</h2>
                    <p className="text-xs text-slate-500">Provide your basic contact details to start the download.</p>
                  </div>

                  {errorMsg && (
                    <div className="p-3 bg-red-50 border border-red-150 rounded-xl text-red-700 text-xs flex items-center gap-2">
                      <FiAlertCircle className="flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Your Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                      />
                      <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Phone Number</label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all"
                      />
                      <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary w-full py-3.5 text-sm cursor-pointer"
                  >
                    {submitting ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      <>
                        <FiDownload /> Download Guide
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <div className="text-center py-8 space-y-6">
                  <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl shadow-inner animate-bounce">
                    ✓
                  </div>
                  
                  <div className="space-y-2">
                    <h2 className="text-2xl font-bold text-navy-950">Thank You!</h2>
                    <p className="text-sm text-slate-500">Your download has been triggered. Please check your browser's download directory.</p>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl text-xs text-slate-500 leading-relaxed border border-slate-100">
                    If the download did not start automatically, please click the button below to retry.
                  </div>

                  <button 
                    onClick={() => triggerDownload('manual_retry')}
                    className="btn-secondary py-2.5 px-6 text-xs w-full"
                  >
                    <FiDownload /> Click Here to Retry
                  </button>

                  <button 
                    onClick={() => { setSuccess(false); setFormData({ name: '', phone: '' }); }}
                    className="text-xs text-brand-600 font-semibold hover:underline block mx-auto"
                  >
                    Download Again / Submit Another Request
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
