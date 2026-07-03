import mongoose from 'mongoose';
import PatientGuide from '../models/PatientGuide.js';

// Handle patient guide lead submission
export const submitGuideRequest = async (req, res, next) => {
  try {
    const { name, phone } = req.body;

    const isDbConnected = mongoose.connection.readyState === 1;

    if (isDbConnected) {
      const newLead = new PatientGuide({ name, phone });
      const saved = await newLead.save();

      return res.status(201).json({
        success: true,
        source: 'database',
        message: 'Lead registered successfully.',
        data: saved
      });
    }

    // Fallback/Mock mode (DB offline)
    const mockLead = {
      _id: 'LEAD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      name,
      phone,
      createdAt: new Date().toISOString()
    };

    console.log('\n📄 [Mock Mode] Patient Guide Download Requested:');
    console.log(JSON.stringify(mockLead, null, 2));
    console.log('------------------------------------\n');

    return res.status(201).json({
      success: true,
      source: 'local_memory_fallback',
      message: 'Guide download registered in simulation mode (Database offline).',
      data: mockLead
    });
  } catch (error) {
    next(error);
  }
};
