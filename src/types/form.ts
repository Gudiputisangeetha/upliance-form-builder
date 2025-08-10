export type FieldType = 'text' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'date';

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  email?: boolean;
  password?: boolean;
}

export interface DerivedFieldConfig {
  parentFields: string[]; // field ids
  formula: string; // e.g., "2025 - parentField1"
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: any;
  options?: string[]; // for select, radio, checkbox
  validation?: ValidationRule;
  derived?: boolean;
  derivedConfig?: DerivedFieldConfig;
}

export interface FormSchema {
  id: string;
  name: string;
  createdAt: string;
  fields: FormField[];
}
// ...existing code...
export interface DerivedFieldConfig {
  parentFields: string[]; // field ids
  formula: string; // e.g., "2025 - dob"
}
