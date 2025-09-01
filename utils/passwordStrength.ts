// utils/passwordStrength.ts
export type PasswordStrength = "Weak" | "Medium" | "Strong" | "Very Strong";

export function getPasswordStrength(password: string): PasswordStrength {
  let score = 0;

  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

  switch (score) {
    case 0:
    case 1:
      return "Weak";
    case 2:
      return "Medium";
    case 3:
      return "Strong";
    case 4:
      return "Very Strong";
    default:
      return "Weak";
  }
}
