import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import DoctorsSection from '../components/DoctorsSection';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import { trackHomepageVisit } from '../utils/analytics';

export default function Home() {
  useEffect(() => {
    // Fire GTM event for homepage visit on mount
    trackHomepageVisit();
  }, []);

  return (
    <div className="space-y-0">
      <Hero />
      <AboutSection />
      <ServicesSection />
      <DoctorsSection />
      <Testimonials />
      <CTASection />
    </div>
  );
}
