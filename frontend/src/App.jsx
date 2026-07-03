import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Home from './pages/Home';
import ClinicDetail from './pages/ClinicDetail';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import PatientGuide from './pages/PatientGuide';
import BookAppointment from './pages/BookAppointment';

// Scroll Restoration Utility
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      
      {/* Global Layout */}
      <div className="flex flex-col min-h-screen bg-slate-50 text-navy-850 font-sans">
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/clinics/:id" element={<ClinicDetail />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/patient-guide" element={<PatientGuide />} />
            <Route path="/book-appointment" element={<BookAppointment />} />
            
            {/* Fallback redirect */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        
        <Footer />
        
        {/* Floating Helpline / WhatsApp Widgets */}
        <FloatingActions />
      </div>
    </Router>
  );
}
