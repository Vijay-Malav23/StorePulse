const { body, validationResult } = require('express-validator');

// Central place for all form validation rules from the spec:
// Name: 20-60 chars | Address: max 400 chars
// Password: 8-16 chars, at least 1 uppercase + 1 special char
// Email: standard email format

const nameRule = body('name')
  .trim()
  .isLength({ min: 20, max: 60 })
  .withMessage('Name must be between 20 and 60 characters');

const addressRule = body('address')
  .trim()
  .isLength({ max: 400 })
  .withMessage('Address must not exceed 400 characters');

const emailRule = body('email')
  .trim()
  .isEmail()
  .withMessage('Must be a valid email address');

const passwordRule = body('password')
  .isLength({ min: 8, max: 16 })
  .withMessage('Password must be 8-16 characters')
  .matches(/[A-Z]/)
  .withMessage('Password must contain at least one uppercase letter')
  .matches(/[!@#$%^&*(),.?":{}|<>]/)
  .withMessage('Password must contain at least one special character');

const ratingRule = body('rating')
  .isInt({ min: 1, max: 5 })
  .withMessage('Rating must be an integer between 1 and 5');

// Runs after the rule chains above and returns 400 with all errors if any failed
function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
}

module.exports = {
  nameRule,
  addressRule,
  emailRule,
  passwordRule,
  ratingRule,
  handleValidation,
};
