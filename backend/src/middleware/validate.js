import { body, validationResult } from 'express-validator';

// Helper to check validation results
const validateResults = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  next();
};

// Appointment booking validation
export const validateAppointment = [
  body('patientName')
    .trim()
    .notEmpty()
    .withMessage('Patient name is required')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters long'),
  
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^\+?[0-9\s-]{10,15}$/)
    .withMessage('Please enter a valid 10-15 digit phone number'),
  
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required')
    .isEmail()
    .withMessage('Please enter a valid email address'),
  
  body('age')
    .isInt({ min: 0, max: 120 })
    .withMessage('Age must be a valid number between 0 and 120'),
  
  body('gender')
    .trim()
    .notEmpty()
    .withMessage('Gender is required')
    .isIn(['Male', 'Female', 'Other'])
    .withMessage('Gender must be Male, Female, or Other'),
  
  body('city')
    .trim()
    .notEmpty()
    .withMessage('City is required'),
  
  body('clinicId')
    .trim()
    .notEmpty()
    .withMessage('Clinic selection is required'),

  body('clinicName')
    .trim()
    .notEmpty()
    .withMessage('Clinic name is required'),
  
  body('doctorName')
    .trim()
    .notEmpty()
    .withMessage('Doctor selection is required'),
  
  body('date')
    .trim()
    .notEmpty()
    .withMessage('Appointment date is required'),
  
  body('timeSlot')
    .trim()
    .notEmpty()
    .withMessage('Time slot selection is required'),
  
  body('symptoms')
    .trim()
    .notEmpty()
    .withMessage('Reason for visit or symptoms are required'),

  validateResults
];

// Patient guide lead validation
export const validateGuideRequest = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2 })
    .withMessage('Name must be at least 2 characters long'),
  
  body('phone')
    .trim()
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^\+?[0-9\s-]{10,15}$/)
    .withMessage('Please enter a valid 10-15 digit phone number'),

  validateResults
];
