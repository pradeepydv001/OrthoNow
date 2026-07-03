/**
 * Reusable analytics utility based on Google Tag Manager (GTM) dataLayer.
 * Standardizes event names and parameters for clean data extraction.
 */

// Safe wrapper for dataLayer.push to handle environments where window is not defined (e.g. during SSR/Prerendering)
export const trackEvent = (eventName, eventParams = {}) => {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    
    const payload = {
      event: eventName,
      ...eventParams,
      timestamp: new Date().toISOString()
    };
    
    window.dataLayer.push(payload);
    
    // Log in development for testing/debugging purposes
    // Using a safe runtime check since process.env might not be defined in standard browser bundles without bundler injects
    const isDev = typeof process !== 'undefined' && process.env && process.env.NODE_ENV === 'development';
    if (isDev || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      console.log(`[GTM Push] Event: ${eventName}`, payload);
    }
  }
};

/**
 * 1. Homepage Visit Event
 */
export const trackHomepageVisit = () => {
  /* GTM event fired for home page view */
  trackEvent('homepage_visit', {
    page_title: 'OrthoNow | Premium Orthopaedic Clinics & Joint Care',
    page_path: '/'
  });
};

/**
 * 2. Clinic Page View Event
 * @param {Object} clinic - The clinic object containing details
 */
export const trackClinicPageView = (clinic) => {
  if (!clinic) return;
  /* GTM event fired for individual clinic details view */
  trackEvent('clinic_page_view', {
    clinic_id: clinic.id,
    clinic_name: clinic.name,
    clinic_city: clinic.city,
    clinic_specialties: Array.isArray(clinic.specialties) ? clinic.specialties.join(', ') : clinic.specialties || ''
  });
};

/**
 * 3. Blog List View Event
 * @param {Object} params - Search and tag parameters
 */
export const trackBlogListView = ({ totalArticles, selectedTag, searchQuery }) => {
  /* GTM event fired when the blog list is loaded/viewed */
  trackEvent('blog_list_view', {
    total_articles: totalArticles || 0,
    selected_tag: selectedTag || 'All',
    search_query: searchQuery || ''
  });
};

/**
 * 4. Blog Detail View Event
 * @param {Object} blog - The blog post details
 */
export const trackBlogDetailView = (blog) => {
  if (!blog) return;
  /* GTM event fired when a specific blog post is viewed */
  trackEvent('blog_detail_view', {
    blog_id: blog.id,
    blog_title: blog.title,
    blog_author: blog.author,
    blog_tags: Array.isArray(blog.tags) ? blog.tags.join(', ') : blog.tags || ''
  });
};

/**
 * 5. Blog Scroll Depth Event
 * @param {Object} blog - The blog post details
 * @param {number} scrollPercentage - 25, 50, 75, or 100
 */
export const trackBlogScrollDepth = (blog, scrollPercentage) => {
  if (!blog) return;
  /* GTM event fired when user scrolls past a milestone on a blog post */
  trackEvent('blog_scroll_depth', {
    blog_id: blog.id,
    blog_title: blog.title,
    scroll_percentage: scrollPercentage
  });
};

/**
 * 6. Click-to-Call Event
 * @param {string} phoneNumber - The destination phone number
 * @param {string} clickLocation - Where the click occurred (e.g., 'navbar', 'floating_actions')
 */
export const trackClickToCall = (phoneNumber, clickLocation) => {
  /* GTM event fired when user clicks a telephone call link */
  trackEvent('click_to_call', {
    phone_number: phoneNumber,
    click_location: clickLocation
  });
};

/**
 * 7. WhatsApp Widget Click Event
 * @param {string} phoneNumber - The destination WhatsApp number
 * @param {string} clickLocation - Where the click occurred
 */
export const trackWhatsAppClick = (phoneNumber, clickLocation) => {
  /* GTM event fired when user clicks the WhatsApp button */
  trackEvent('whatsapp_click', {
    phone_number: phoneNumber,
    click_location: clickLocation
  });
};

/**
 * 8. Patient Guide Form Start Event
 */
export const trackPatientGuideFormStart = () => {
  /* GTM event fired when user starts filling out the patient guide lead form */
  trackEvent('patient_guide_form_start', {
    form_name: 'Patient Guide Download'
  });
};

/**
 * 9. Patient Guide Form Submit Event
 * @param {string} status - 'success' or 'error'
 * @param {string} errorMessage - Error details if status is 'error'
 */
export const trackPatientGuideFormSubmit = (status, errorMessage = '') => {
  /* GTM event fired when user submits the patient guide lead form */
  trackEvent('patient_guide_form_submit', {
    form_name: 'Patient Guide Download',
    status,
    error_message: errorMessage
  });
};

/**
 * 10. Patient Guide PDF Download Event
 * @param {string} triggerType - 'automatic' (after submit success) or 'manual_retry' (clicking retry button)
 */
export const trackPatientGuidePDFDownload = (triggerType) => {
  /* GTM event fired when the patient guide PDF is downloaded */
  trackEvent('patient_guide_pdf_download', {
    file_name: 'OrthoNow_Patient_Guide.pdf',
    trigger_type: triggerType
  });
};

/**
 * 11. Appointment Booking Funnel - Step Tracking
 * @param {number} stepNumber - 1, 2, or 3
 * @param {string} stepName - Step description
 * @param {string} completionStatus - 'started' (step 1) or 'in_progress' (steps 2 and 3)
 * @param {Object} formData - Current form state
 */
export const trackBookingFunnelStep = (stepNumber, stepName, completionStatus, formData = {}) => {
  /* GTM event fired when user reaches a booking funnel step */
  trackEvent('appointment_booking_funnel', {
    step_number: stepNumber,
    step_name: stepName,
    clinic_location: formData.clinicName || null,
    specialty: formData.doctorSpecialty || null,
    booking_id: null,
    completion_status: completionStatus
  });
};

/**
 * 12. Appointment Booking Funnel - Booking Completed
 * @param {string} bookingId - Generated appointment database ID
 * @param {Object} formData - Form details
 */
export const trackBookingCompleted = (bookingId, formData = {}) => {
  /* GTM event fired when appointment booking is successfully completed */
  trackEvent('booking_completed', {
    step_number: 4,
    step_name: 'Booking Confirmed',
    clinic_location: formData.clinicName || null,
    specialty: formData.doctorSpecialty || null,
    booking_id: bookingId,
    completion_status: 'completed'
  });
};

/**
 * 13. Appointment Booking Funnel - Booking Abandoned
 * @param {number} lastStepNumber - The step the user was on when they left
 * @param {string} lastStepName - The name of the last step
 * @param {Object} formData - Form state when abandoned
 */
export const trackBookingAbandoned = (lastStepNumber, lastStepName, formData = {}) => {
  /* GTM event fired when user abandons the booking funnel without completing it */
  trackEvent('booking_abandoned', {
    step_number: lastStepNumber,
    step_name: lastStepName,
    clinic_location: formData.clinicName || null,
    specialty: formData.doctorSpecialty || null,
    booking_id: null,
    completion_status: 'abandoned'
  });
};
