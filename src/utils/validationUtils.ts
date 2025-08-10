import type { FormField } from '../types/form';

export function validateField(field: FormField, value: any): string | null {
  if (!field.label || !field.label.trim()) {
    return 'Field label is required';
  }
  if (
    (field.type === 'select' || field.type === 'radio' || field.type === 'checkbox') &&
    (!field.options || field.options.length === 0 || field.options.some(opt => !opt.trim()))
  ) {
    return 'All options must be non-empty';
  }
  if (field.required && (value === undefined || value === '')) {
    return 'This field is required';
  }
  if (field.validation) {
    if (field.validation.minLength && value.length < field.validation.minLength) {
      return `Minimum length is ${field.validation.minLength}`;
    }
    if (field.validation.maxLength && value.length > field.validation.maxLength) {
      return `Maximum length is ${field.validation.maxLength}`;
    }
    if (field.validation.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return 'Invalid email address';
    }
    if (field.validation.password) {
      const passRegex = /^(?=.*[0-9]).{8,}$/;
      if (!passRegex.test(value)) return 'Password must be 8+ chars and contain a number';
    }
  }
  return null;
}