import mongoose from 'mongoose';
import Appointment from '../models/Appointment.js';

// Create a new appointment booking
export const createAppointment = async (req, res, next) => {
  try {
    const {
      patientName,
      phone,
      email,
      age,
      gender,
      city,
      clinicId,
      clinicName,
      doctorName,
      date,
      timeSlot,
      symptoms
    } = req.body;

    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      const newAppointment = new Appointment({
        patientName,
        phone,
        email,
        age,
        gender,
        city,
        clinicId,
        clinicName,
        doctorName,
        date,
        timeSlot,
        symptoms
      });

      const saved = await newAppointment.save();
      return res.status(201).json({
        success: true,
        source: 'database',
        message: 'Appointment booked successfully.',
        data: saved
      });
    }

    // Fallback/Mock mode (DB offline)
    const mockId = 'ORTHO-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    const mockData = {
      _id: mockId,
      patientName,
      phone,
      email,
      age,
      gender,
      city,
      clinicId,
      clinicName,
      doctorName,
      date,
      timeSlot,
      symptoms,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    console.log('\n📅 [Mock Mode] Appointment Received:');
    console.log(JSON.stringify(mockData, null, 2));
    console.log('------------------------------------\n');

    return res.status(201).json({
      success: true,
      source: 'local_memory_fallback',
      message: 'Appointment submitted in simulation mode (Database offline).',
      data: mockData
    });
  } catch (error) {
    next(error);
  }
};
