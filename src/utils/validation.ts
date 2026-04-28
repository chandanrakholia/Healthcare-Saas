export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isMinLength(value: string, min: number): boolean {
  return value.length >= min;
}

export interface ValidationResult {
  valid: boolean;
  message: string;
}

export function validateLoginForm(
  email: string,
  password: string,
): ValidationResult {
  if (!email.trim()) {
    return { valid: false, message: 'Email is required' };
  }
  if (!isValidEmail(email)) {
    return { valid: false, message: 'Please enter a valid email address' };
  }
  if (!password.trim()) {
    return { valid: false, message: 'Password is required' };
  }
  if (!isMinLength(password, 6)) {
    return { valid: false, message: 'Password must be at least 6 characters' };
  }
  return { valid: true, message: '' };
}
