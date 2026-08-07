const { body, validationResult } = require('express-validator');


const validateData = [
      body('name').notEmpty().withMessage('Name is required'),
  body('age').isInt({ min: 1 }).withMessage('Age must be a positive number'),
  body('course').notEmpty().withMessage('Course is required'),
  body('email').isEmail().withMessage('Invalid email'),
  body('enrolledYear')
    .isInt({ min: 2000, max: new Date().getFullYear() })
    .withMessage('Enrolled year must be a valid year'),
]

module.exports = validateData;