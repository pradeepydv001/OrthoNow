import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { bookAppointment, getClinics } from '../api';
import { FiUser, FiPhone, FiMail, FiCalendar, FiClock, FiActivity, FiArrowRight, FiArrowLeft, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { FaHospital, FaUserMd } from 'react-icons/fa';
import { trackBookingFunnelStep, trackBookingCompleted, trackBookingAbandoned } from '../utils/analytics';

const TIME_SLOTS = [
  "09:00 AM - 10:00 AM",
  "10:00 AM - 11:00 AM",
  "11:00 AM - 12:00 PM",
  "12:00 PM - 01:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM",
  "05:00 PM - 06:00 PM",
  "06:00 PM - 07:00 PM"
];

export default function BookAppointment() {
  const routerLocation = useLocation();
  
  // Form State
  const [step, setStep] = useState(1);
  const [clinics, setClinics] = useState([]);
  const [loadingClinics, setLoadingClinics] = useState(true);
  
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    email: '',
    age: '',
    gender: '',
    city: '',
    clinicId: '',
    clinicName: '',
    doctorName: '',
    date: '',
    timeSlot: '',
    symptoms: ''
  });

  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [appointmentResult, setAppointmentResult] = useState(null);

  // Fetch clinics for select dropdowns
  useEffect(() => {
    const fetchClinics = async () => {
      try {
        setLoadingClinics(true);
        const data = await getClinics();
        setClinics(data);
      } catch (err) {
        console.error("Failed to load clinics options", err);
      } finally {
        setLoadingClinics(false);
      }
    };
    fetchClinics();
  }, []);

  // Handle pre-selections from react-router navigation state
  useEffect(() => {
    if (clinics.length > 0 && routerLocation.state) {
      const { preselectedCity, preselectedClinic, preselectedDoctor } = routerLocation.state;
      
      let updatedData = { ...formData };
      
      if (preselectedCity) updatedData.city = preselectedCity;
      
      if (preselectedClinic) {
        const foundClinic = clinics.find(c => c.name === preselectedClinic || c.id === preselectedClinic);
        if (foundClinic) {
          updatedData.clinicId = foundClinic.id;
          updatedData.clinicName = foundClinic.name;
          updatedData.city = foundClinic.city;
        }
      }
      
      if (preselectedDoctor) updatedData.doctorName = preselectedDoctor;
      
      setFormData(prev => ({ ...prev, ...updatedData }));
      
      // Auto move to step 2 if city or clinic is preselected
      if (preselectedCity || preselectedClinic) {
        setStep(2);
      }
    }
  }, [clinics, routerLocation.state]);

  // Derived Options
  const filteredClinics = clinics.filter(c => c.city === formData.city);
  const selectedClinicObj = clinics.find(c => c.id === formData.clinicId);
  const availableDoctors = selectedClinicObj ? selectedClinicObj.doctors : [];

  // Refs for tracking funnel abandonment
  const isCompletedRef = useRef(false);
  const maxStepRef = useRef(1);
  const formDataRef = useRef(formData);
  const availableDoctorsRef = useRef([]);

  useEffect(() => {
    isCompletedRef.current = !!appointmentResult;
  }, [appointmentResult]);

  useEffect(() => {
    if (step > maxStepRef.current) {
      maxStepRef.current = step;
    }
  }, [step]);

  useEffect(() => {
    formDataRef.current = formData;
  }, [formData]);

  useEffect(() => {
    availableDoctorsRef.current = availableDoctors;
  }, [availableDoctors]);

  // Track funnel steps
  useEffect(() => {
    if (step >= 1 && step <= 3 && !appointmentResult) {
      const selectedDoctorObj = availableDoctors.find(d => d.name === formData.doctorName);
      const doctorSpecialty = selectedDoctorObj ? selectedDoctorObj.specialty : null;
      
      const stepNames = {
        1: "Patient Info",
        2: "Location & Slot",
        3: "Confirm Visit"
      };

      // Push structured booking funnel step to GTM
      trackBookingFunnelStep(
        step,
        stepNames[step] || `Step ${step}`,
        step === 1 ? 'started' : 'in_progress',
        {
          clinicName: formData.clinicName,
          doctorSpecialty: doctorSpecialty
        }
      );
    }
  }, [step, formData.clinicName, formData.doctorName, appointmentResult]);

  // Track abandonment on page exit (unmount) or browser/tab close
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (!isCompletedRef.current) {
        const selectedDoctorObj = availableDoctorsRef.current.find(d => d.name === formDataRef.current.doctorName);
        const doctorSpecialty = selectedDoctorObj ? selectedDoctorObj.specialty : null;
        
        const stepNames = {
          1: "Patient Info",
          2: "Location & Slot",
          3: "Confirm Visit"
        };
        
        trackBookingAbandoned(
          maxStepRef.current,
          stepNames[maxStepRef.current] || `Step ${maxStepRef.current}`,
          {
            clinicName: formDataRef.current.clinicName,
            doctorSpecialty: doctorSpecialty
          }
        );
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      
      if (!isCompletedRef.current) {
        const selectedDoctorObj = availableDoctorsRef.current.find(d => d.name === formDataRef.current.doctorName);
        const doctorSpecialty = selectedDoctorObj ? selectedDoctorObj.specialty : null;
        
        const stepNames = {
          1: "Patient Info",
          2: "Location & Slot",
          3: "Confirm Visit"
        };
        
        trackBookingAbandoned(
          maxStepRef.current,
          stepNames[maxStepRef.current] || `Step ${maxStepRef.current}`,
          {
            clinicName: formDataRef.current.clinicName,
            doctorSpecialty: doctorSpecialty
          }
        );
      }
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Clear validation error on change
    setValidationError('');

    if (name === 'city') {
      setFormData(prev => ({
        ...prev,
        city: value,
        clinicId: '',
        clinicName: '',
        doctorName: ''
      }));
    } else if (name === 'clinicId') {
      const selectedClinic = clinics.find(c => c.id === value);
      setFormData(prev => ({
        ...prev,
        clinicId: value,
        clinicName: selectedClinic ? selectedClinic.name : '',
        doctorName: ''
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Step Navigations & Valdation
  const validateStep = () => {
    if (step === 1) {
      if (!formData.patientName.trim()) return "Patient name is required.";
      if (!formData.phone.trim() || !/^\+?[0-9\s-]{10,15}$/.test(formData.phone)) return "A valid 10-15 digit phone number is required.";
      if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) return "A valid email address is required.";
      if (!formData.age || isNaN(formData.age) || parseInt(formData.age) < 0 || parseInt(formData.age) > 120) return "Please enter a valid age between 0 and 120.";
      if (!formData.gender) return "Gender selection is required.";
    }
    if (step === 2) {
      if (!formData.city) return "Please select a city.";
      if (!formData.clinicId) return "Please select a clinic location.";
      if (!formData.doctorName) return "Please choose an orthopaedic doctor.";
      if (!formData.date) return "Please select an appointment date.";
      
      // Ensure date is not in the past
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selectedDate < today) return "Appointment date cannot be in the past.";

      if (!formData.timeSlot) return "Please pick a preferred time slot.";
    }
    if (step === 3) {
      if (!formData.symptoms.trim()) return "Please describe your symptoms or reason for visit.";
    }
    return null;
  };

  const nextStep = () => {
    const error = validateStep();
    if (error) {
      setValidationError(error);
      return;
    }
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setValidationError('');
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateStep();
    if (error) {
      setValidationError(error);
      return;
    }

    try {
      setSubmitting(true);
      setValidationError('');
      const payload = {
        ...formData,
        age: parseInt(formData.age)
      };
      
      const response = await bookAppointment(payload);
      
      if (response.success) {
        setAppointmentResult(response.data);
        
        // Track Booking Completed in GTM
        const selectedDoctorObj = availableDoctors.find(d => d.name === formData.doctorName);
        const doctorSpecialty = selectedDoctorObj ? selectedDoctorObj.specialty : null;
        trackBookingCompleted(response.data._id, {
          clinicName: formData.clinicName || response.data.clinicName,
          doctorSpecialty: doctorSpecialty || response.data.doctorSpecialty
        });
      } else {
        setValidationError(response.message || 'Booking submission failed. Please try again.');
      }
    } catch (err) {
      setValidationError('Failed to connect to servers. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 pt-24 pb-20 min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Success Screen */}
        {appointmentResult ? (
          <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-premium text-center space-y-6 max-w-lg mx-auto">
            <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto text-3xl shadow-inner animate-bounce">
              ✓
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-navy-950">Appointment Confirmed!</h2>
              <p className="text-sm text-slate-500">Your orthopaedic consultation slot has been booked.</p>
              <div className="inline-block bg-slate-100 border border-slate-200 rounded-xl px-4 py-2 mt-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Booking Reference ID</span>
                <span className="font-mono text-sm font-bold text-navy-950">{appointmentResult._id}</span>
              </div>
            </div>

            {/* Recipt grid */}
            <div className="bg-slate-50 rounded-2xl p-6 text-left text-xs space-y-3 border border-slate-100">
              <div className="flex justify-between border-b border-slate-205/60 pb-2">
                <span className="text-slate-400 font-medium">Patient Name:</span>
                <span className="font-bold text-navy-950">{appointmentResult.patientName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-205/60 pb-2">
                <span className="text-slate-400 font-medium">Clinic Branch:</span>
                <span className="font-bold text-navy-950">{appointmentResult.clinicName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-205/60 pb-2">
                <span className="text-slate-400 font-medium">Consultant Doctor:</span>
                <span className="font-bold text-navy-950">{appointmentResult.doctorName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-205/60 pb-2">
                <span className="text-slate-400 font-medium">Date & Time:</span>
                <span className="font-bold text-brand-650">{appointmentResult.date} at {appointmentResult.timeSlot}</span>
              </div>
            </div>

            <div className="p-4 bg-brand-50 text-brand-850 rounded-2xl text-xs text-left leading-normal border border-brand-100">
              💡 <strong>Important Instructions:</strong> Please arrive at the clinic 15 minutes before your scheduled slot. Remember to bring any previous X-rays, MRI scans, or medical reports with you.
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => { setAppointmentResult(null); setStep(1); setFormData({
                  patientName: '', phone: '', email: '', age: '', gender: '', city: '', clinicId: '', clinicName: '', doctorName: '', date: '', timeSlot: '', symptoms: ''
                }); }}
                className="btn-secondary w-full py-3 text-xs"
              >
                Book Another Appointment
              </button>
              <Link to="/" className="btn-primary w-full py-3 text-xs">Return to Home</Link>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-10 shadow-premium">
            
            {/* Form Title & Progress Steps */}
            <div className="space-y-6 mb-8 text-center sm:text-left">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-navy-950">Book a Consultation Slot</h1>
                <p className="text-xs text-slate-500 mt-1">Submit your details to secure an appointment with our specialists.</p>
              </div>

              {/* Progress Steps Indicators */}
              <div className="flex items-center justify-center sm:justify-start gap-4">
                {[
                  { label: "Patient Info", num: 1 },
                  { label: "Location & Slot", num: 2 },
                  { label: "Confirm Visit", num: 3 }
                ].map((s, idx) => (
                  <React.Fragment key={s.num}>
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                        step === s.num 
                          ? 'bg-brand-600 text-white shadow-md' 
                          : step > s.num 
                            ? 'bg-green-100 text-green-700 border border-green-200' 
                            : 'bg-slate-100 text-slate-400'
                      }`}>
                        {step > s.num ? <FiCheck /> : s.num}
                      </div>
                      <span className={`text-xs font-bold hidden sm:inline ${step === s.num ? 'text-navy-950' : 'text-slate-400'}`}>
                        {s.label}
                      </span>
                    </div>
                    {idx < 2 && <div className="w-8 h-[2px] bg-slate-200 hidden sm:block" />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Global Validation Alert */}
            {validationError && (
              <div className="mb-6 p-4 bg-red-50 border border-red-150 rounded-2xl text-red-700 text-sm flex items-center gap-2.5">
                <FiAlertCircle className="flex-shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Appointment Steps Forms */}
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* STEP 1: PATIENT INFORMATION */}
              {step === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Patient Full Name</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="patientName"
                        required
                        placeholder="John Doe"
                        value={formData.patientName}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                      />
                      <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Phone Number</label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="9876543210"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                      />
                      <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Email Address</label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="john.doe@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                      />
                      <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
                    </div>
                  </div>

                  {/* Age */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Patient Age</label>
                    <input
                      type="number"
                      name="age"
                      required
                      placeholder="e.g. 45"
                      min="0"
                      max="120"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                    />
                  </div>

                  {/* Gender */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Patient Gender</label>
                    <select
                      name="gender"
                      required
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 2: LOCATION & DOCTOR SCHEDULING */}
              {step === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Select City */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Select City</label>
                    <select
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                    >
                      <option value="">Choose City</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Chennai">Chennai</option>
                    </select>
                  </div>

                  {/* Select Clinic */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Select Clinic Branch</label>
                    <select
                      name="clinicId"
                      required
                      disabled={!formData.city || loadingClinics}
                      value={formData.clinicId}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white disabled:opacity-50"
                    >
                      <option value="">Choose Clinic</option>
                      {filteredClinics.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Select Doctor */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Select Orthopaedic Doctor</label>
                    <select
                      name="doctorName"
                      required
                      disabled={!formData.clinicId}
                      value={formData.doctorName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white disabled:opacity-50"
                    >
                      <option value="">Choose Doctor</option>
                      {availableDoctors.map(doc => (
                        <option key={doc.name} value={doc.name}>{doc.name} ({doc.specialty})</option>
                      ))}
                    </select>
                  </div>

                  {/* Date Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Choose Date</label>
                    <div className="relative">
                      <input
                        type="date"
                        name="date"
                        required
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                      />
                      <FiCalendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none" />
                    </div>
                  </div>

                  {/* Time Slot Selector */}
                  <div className="space-y-1.5 md:col-span-2">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Available Time Slots</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-1">
                      {TIME_SLOTS.map(slot => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => handleInputChange({ target: { name: 'timeSlot', value: slot } })}
                          className={`px-3 py-3 border rounded-xl text-xs font-bold text-center transition-all ${
                            formData.timeSlot === slot 
                              ? 'bg-brand-600 border-brand-600 text-white shadow-md' 
                              : 'bg-slate-50 hover:bg-slate-100 text-navy-800 border-slate-200'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: SYMPTOMS & CONFIRMATION SUMMARY */}
              {step === 3 && (
                <div className="space-y-6">
                  {/* Symptoms Input */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-navy-900 uppercase tracking-wide block">Reason for Visit / Symptoms</label>
                    <div className="relative">
                      <textarea
                        name="symptoms"
                        rows="3"
                        required
                        placeholder="Describe your joint pain, injury history, or request details..."
                        value={formData.symptoms}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white"
                      />
                      <FiActivity className="absolute left-3.5 top-4 text-slate-400 text-base" />
                    </div>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-slate-450 border-b border-slate-200 pb-2">Review Booking Summary</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-slate-400 font-semibold uppercase tracking-wider block">Patient Details</span>
                        <p className="font-bold text-navy-950 mt-0.5">{formData.patientName} ({formData.age} years old, {formData.gender})</p>
                        <p className="text-slate-500">{formData.email} • {formData.phone}</p>
                      </div>

                      <div>
                        <span className="text-slate-400 font-semibold uppercase tracking-wider block">Selected Clinic</span>
                        <p className="font-bold text-navy-950 mt-0.5">{formData.clinicName || 'Not Selected'}</p>
                        <p className="text-slate-500">{formData.city}</p>
                      </div>

                      <div className="sm:col-span-2">
                        <span className="text-slate-400 font-semibold uppercase tracking-wider block">Appointment Slot & Doctor</span>
                        <p className="font-bold text-brand-650 mt-0.5">{formData.doctorName} ({formData.timeSlot})</p>
                        <p className="text-slate-500 font-semibold mt-0.5">Date: {formData.date}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex justify-between items-center pt-6 border-t border-slate-100">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="btn-secondary py-3 px-6 text-sm"
                  >
                    <FiArrowLeft /> Back
                  </button>
                ) : (
                  <div /> // Dummy div for spacer
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="btn-primary py-3 px-6 text-sm cursor-pointer"
                  >
                    Next <FiArrowRight />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary py-3.5 px-8 text-sm cursor-pointer"
                  >
                    {submitting ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      <>Book Appointment Now</>
                    )}
                  </button>
                )}
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
