import { body, validationResult } from "express-validator";

// ✅ Product validation rules
export const productValidationRules = [
  body("name")
    .trim()
    .notEmpty().withMessage("Product name is required.")
    .isLength({ min: 3 }).withMessage("Product name must be at least 3 characters."),

  body("price")
    .notEmpty().withMessage("Price is required.")
    .isFloat({ gt: 0 }).withMessage("Price must be a positive number."),

  body("category")
    .optional()
    .isString().withMessage("Category must be a string."),

  body("description")
    .optional()
    .isLength({ max: 200 }).withMessage("Description cannot exceed 200 characters."),
];

// ✅ Middleware to handle validation errors
export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Send consistent response for validation issues
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};
