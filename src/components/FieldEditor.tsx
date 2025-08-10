import type { FormField, FieldType } from '../types/form';
import { Box, TextField, FormControlLabel, MenuItem, Button, Switch, Typography, Select, InputLabel, Checkbox } from '@mui/material';
import { useState } from 'react';

interface Props {
  field: FormField;
  onChange: (field: FormField) => void;
  onDelete: () => void;
  allFields?: FormField[];
}

const fieldTypes: { value: FieldType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'number', label: 'Number' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'select', label: 'Select' },
  { value: 'radio', label: 'Radio' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'date', label: 'Date' },
];

export default function FieldEditor({ field, onChange, onDelete, allFields = [] }: Props) {
  const [labelError, setLabelError] = useState<string | null>(null);

  // Options for select/radio/checkbox
  const handleOptionChange = (idx: number, value: string) => {
    const options = field.options ? [...field.options] : [];
    options[idx] = value;
    onChange({ ...field, options });
  };
  const handleAddOption = () => {
    const options = field.options ? [...field.options, ''] : [''];
    onChange({ ...field, options });
  };
  const handleRemoveOption = (idx: number) => {
    const options = field.options ? field.options.filter((_, i) => i !== idx) : [];
    onChange({ ...field, options });
  };

  // Derived field UI
  const parentCandidates = allFields.filter(f => f.id !== field.id);

  // Validate label on blur
  const handleLabelBlur = () => {
    if (!field.label.trim()) setLabelError('Label is required');
    else setLabelError(null);
  };

  // Validate options for select/radio/checkbox
  const optionsError =
    (['select', 'radio', 'checkbox'].includes(field.type) &&
      (field.options?.some(opt => !opt.trim()) || !field.options?.length))
      ? 'All options must be non-empty'
      : null;

  return (
    <Box display="flex" gap={2} alignItems="center" mb={2} flexWrap="wrap">
      {/* Field type dropdown */}
      <TextField
        select
        label="Type"
        value={field.type}
        onChange={e => onChange({ ...field, type: e.target.value as FieldType })}
        size="small"
        sx={{ width: 120 }}
        inputProps={{ 'aria-label': 'Field type' }}
      >
        {fieldTypes.map(ft => (
          <MenuItem key={ft.value} value={ft.value}>{ft.label}</MenuItem>
        ))}
      </TextField>
      {/* Label */}
      <TextField
        label="Label"
        value={field.label}
        onChange={e => onChange({ ...field, label: e.target.value })}
        onBlur={handleLabelBlur}
        error={!!labelError}
        helperText={labelError}
        size="small"
        required
        inputProps={{ 'aria-label': 'Field label' }}
      />
      {/* Required */}
      <FormControlLabel
        control={
          <Checkbox
            checked={field.required}
            onChange={e => onChange({ ...field, required: e.target.checked })}
            inputProps={{ 'aria-label': 'Required' }}
          />
        }
        label="Required"
      />
      {/* Default value */}
      <TextField
        label="Default"
        value={field.defaultValue || ''}
        onChange={e => onChange({ ...field, defaultValue: e.target.value })}
        size="small"
        inputProps={{ 'aria-label': 'Default value' }}
      />
      {/* Validation controls */}
      {(field.type === 'text' || field.type === 'textarea') && (
        <>
          <TextField
            label="Min Length"
            type="number"
            value={field.validation?.minLength || ''}
            onChange={e => onChange({
              ...field,
              validation: { ...field.validation, minLength: Number(e.target.value) || undefined }
            })}
            size="small"
            sx={{ width: 100 }}
            inputProps={{ min: 0, 'aria-label': 'Min length' }}
          />
          <TextField
            label="Max Length"
            type="number"
            value={field.validation?.maxLength || ''}
            onChange={e => onChange({
              ...field,
              validation: { ...field.validation, maxLength: Number(e.target.value) || undefined }
            })}
            size="small"
            sx={{ width: 100 }}
            inputProps={{ min: 0, 'aria-label': 'Max length' }}
          />
        </>
      )}
      {field.type === 'text' && (
        <>
          <FormControlLabel
            control={
              <Checkbox
                checked={!!field.validation?.email}
                onChange={e => onChange({
                  ...field,
                  validation: { ...field.validation, email: e.target.checked || undefined }
                })}
                inputProps={{ 'aria-label': 'Email validation' }}
              />
            }
            label="Email"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={!!field.validation?.password}
                onChange={e => onChange({
                  ...field,
                  validation: { ...field.validation, password: e.target.checked || undefined }
                })}
                inputProps={{ 'aria-label': 'Password validation' }}
              />
            }
            label="Password"
          />
        </>
      )}
      {/* Options for select/radio/checkbox */}
      {(field.type === 'select' || field.type === 'radio' || field.type === 'checkbox') && (
        <Box>
          <Button size="small" onClick={handleAddOption} sx={{ mb: 1 }}>
            Add Option
          </Button>
          {(field.options || []).map((opt, idx) => (
            <Box key={idx} display="flex" alignItems="center">
              <TextField
                label={`Option ${idx + 1}`}
                value={opt}
                onChange={e => handleOptionChange(idx, e.target.value)}
                size="small"
                error={!opt.trim()}
                helperText={!opt.trim() ? 'Required' : ''}
                inputProps={{ 'aria-label': `Option ${idx + 1}` }}
              />
              <Button color="error" size="small" onClick={() => handleRemoveOption(idx)}>X</Button>
            </Box>
          ))}
          {optionsError && (
            <Typography color="error" variant="caption">{optionsError}</Typography>
          )}
        </Box>
      )}
      {/* Derived field controls */}
      <FormControlLabel
        control={
          <Switch
            checked={!!field.derived}
            onChange={e => onChange({ ...field, derived: e.target.checked, derivedConfig: e.target.checked ? { parentFields: [], formula: '' } : undefined })}
            inputProps={{ 'aria-label': 'Derived field' }}
          />
        }
        label="Derived"
      />
      {field.derived && (
        <Box>
          <InputLabel>Parent Fields</InputLabel>
          <Select
            multiple
            value={field.derivedConfig?.parentFields || []}
            onChange={e =>
              onChange({
                ...field,
                derivedConfig: {
                  ...field.derivedConfig,
                  parentFields: Array.from(e.target.value as string[]),
                  formula: field.derivedConfig?.formula || '',
                },
              })
            }
            size="small"
            sx={{ minWidth: 120 }}
            inputProps={{ 'aria-label': 'Parent fields' }}
          >
            {parentCandidates.map(f => (
              <MenuItem key={f.id} value={f.id}>{f.label || f.id}</MenuItem>
            ))}
          </Select>
          <TextField
            label="Formula"
            value={field.derivedConfig?.formula || ''}
            onChange={e =>
              onChange({
                ...field,
                derivedConfig: {
                  ...field.derivedConfig,
                  formula: e.target.value,
                  parentFields: field.derivedConfig?.parentFields || [],
                },
              })
            }
            size="small"
            sx={{ ml: 1 }}
            placeholder="e.g. 2025 - dob"
            inputProps={{ 'aria-label': 'Derived formula' }}
          />
          <Typography variant="caption" color="text.secondary">
            Use parent field IDs as variables in formula.
          </Typography>
        </Box>
      )}
      <Button color="error" onClick={onDelete}>DELETE</Button>
    </Box>
  );
}