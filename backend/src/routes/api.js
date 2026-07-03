import express from 'express';
import { getAllClinics, getClinicById } from '../controllers/clinicController.js';
import { getAllBlogs, getBlogById } from '../controllers/blogController.js';
import { createAppointment } from '../controllers/appointmentController.js';
import { submitGuideRequest } from '../controllers/guideController.js';
import { validateAppointment, validateGuideRequest } from '../middleware/validate.js';

const router = express.Router();

// Clinic routes
router.get('/clinics', getAllClinics);
router.get('/clinics/:id', getClinicById);

// Blog routes
router.get('/blogs', getAllBlogs);
router.get('/blogs/:id', getBlogById);

// Post interactions
router.post('/appointments', validateAppointment, createAppointment);
router.post('/patient-guide', validateGuideRequest, submitGuideRequest);

export default router;
