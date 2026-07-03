import mongoose from 'mongoose';

const patientGuideSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true
});

const PatientGuide = mongoose.model('PatientGuide', patientGuideSchema);

export default PatientGuide;
