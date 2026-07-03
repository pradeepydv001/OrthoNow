import mongoose from 'mongoose';
import Clinic from '../models/Clinic.js';
import { clinicsData } from '../seed/data.js';

// Get all clinics
export const getAllClinics = async (req, res, next) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      const clinics = await Clinic.find({});
      // If DB connected but empty (e.g. not seeded yet), return the raw seed data as a safeguard
      if (clinics.length > 0) {
        return res.status(200).json({ source: 'database', data: clinics });
      }
    }

    // Fallback/Mock mode
    return res.status(200).json({ source: 'local_memory', data: clinicsData });
  } catch (error) {
    next(error);
  }
};

// Get single clinic by ID (slug)
export const getClinicById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      const clinic = await Clinic.findOne({ id });
      if (clinic) {
        return res.status(200).json({ source: 'database', data: clinic });
      }
    }

    // Fallback/Mock mode
    const clinic = clinicsData.find(c => c.id === id);
    if (!clinic) {
      return res.status(404).json({ message: `Clinic with ID '${id}' not found.` });
    }

    return res.status(200).json({ source: 'local_memory', data: clinic });
  } catch (error) {
    next(error);
  }
};
