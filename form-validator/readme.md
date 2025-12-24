# Form Validator

A client-side form validation component that validates user input
using regular expressions and provides inline error feedback.

The component validates username, email, and password fields on
form submission and displays contextual error messages based on
validation results.

## Concepts Covered
- Form submission handling
- Regular expression validation
- Input sanitization (`trim`)
- Conditional DOM updates
- Preventing default browser behavior

## Validation Rules
- Username: alphanumeric characters and underscores (3–20 chars)
- Email: standard email format
- Password: minimum 8 characters with uppercase, lowercase,
  number, and special character

## Behavior
- Displays field-level error messages for invalid input
- Shows a success message when all validations pass
- Prevents form submission if validation fails

## Notes
This component focuses on client-side validation only and does not
handle authentication or server-side checks.


![alt text](image.png)

![alt text](image-1.png)