import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  experience: { type: String, required: true },
  specialty: { type: String, required: true },
  image: { type: String, required: true },
  availability: { type: String, required: true }
});

const clinicSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    enum: ['Bengaluru', 'Hyderabad', 'Chennai'],
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  timings: {
    type: String,
    required: true,
    trim: true
  },
  mapEmbedUrl: {
    type: String,
    trim: true
  },
  specialties: [{
    type: String,
    trim: true
  }],
  doctors: [doctorSchema],
  image: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

const Clinic = mongoose.model('Clinic', clinicSchema);

export default Clinic;
