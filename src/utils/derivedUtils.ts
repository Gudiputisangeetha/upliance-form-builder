import type { FormField } from '../types/form';
export function computeDerivedValue(field: FormField, values: Record<string, any>): any {
  if (!field.derived || !field.derivedConfig) return '';
  try {
    // Build a function with parent field ids as variables
    const args = field.derivedConfig.parentFields;
    const argValues = args.map(id => values[id]);
    // eslint-disable-next-line no-new-func
    const fn = new Function(...args, `return ${field.derivedConfig.formula};`);
    return fn(...argValues);
  } catch {
    return '';
  }
}