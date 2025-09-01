// utils/passwordValidator.ts
export function validatePassword(password: string): string | null {
  const minLength = 8;
  const maxLength = 64;

  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters long.`;
  }

  if (password.length > maxLength) {
    return `Password must not exceed ${maxLength} characters.`;
  }

  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter.";
  }

  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter.";
  }

  if (!/[0-9]/.test(password)) {
    return "Password must contain at least one number.";
  }

  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return "Password must contain at least one special character.";
  }

  if (/\s/.test(password)) {
    return "Password must not contain spaces.";
  }

  // Optional: blacklist weak passwords
  const weakPasswords = ["password", "123456", "qwerty", "admin", "letmein"];
  if (weakPasswords.includes(password.toLowerCase())) {
    return "This password is too common. Please choose a stronger one.";
  }

  return null; // ✅ Valid password
}
