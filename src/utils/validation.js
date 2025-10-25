export const validatePassword = (password) => {
  const errors = [];

  //  uppercase
  if (!/[A-Z]/.test(password)) {
    errors.push("Must have an uppercase letter");
  }

  //  lowercase
  if (!/[a-z]/.test(password)) {
    errors.push("Must have a lowercase letter");
  }

  // check length
  if (password.length < 6) {
    errors.push("Length must be at least 6 characters");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};
