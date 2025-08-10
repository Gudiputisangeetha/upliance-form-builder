import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import { Box, Typography, TextField, Checkbox, FormControlLabel, MenuItem, Button, RadioGroup, Radio, FormGroup, FormControl, FormLabel, Snackbar, Alert } from '@mui/material';
import type { FormField } from '../types/form';
import { validateField } from '../utils/validationUtils';
import ValidationMessages from '../components/ValidationMessages';
import { computeDerivedValue } from '../utils/derivedUtils';

export default function PreviewForm() {
  const currentForm = useSelector((state: RootState) => state.form.currentForm);
  const [values, setValues] = useState<{ [key: string]: any }>({});
  const [errors, setErrors] = useState<{ [key: string]: string | null }>({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  useEffect(() => {
    if (currentForm) {
      const defaults: { [key: string]: any } = {};
      currentForm.fields.forEach(f => {
        defaults[f.id] = f.defaultValue || '';
      });
      setValues(defaults);
      setErrors({});
    }
  }, [currentForm]);

  // Derived fields auto-update
  useEffect(() => {
    if (!currentForm) return;
    const derivedUpdates: Record<string, any> = {};
    currentForm.fields.forEach(field => {
      if (field.derived && field.derivedConfig) {
        derivedUpdates[field.id] = computeDerivedValue(field, values);
      }
    });
    if (Object.keys(derivedUpdates).length > 0) {
      setValues(v => ({ ...v, ...derivedUpdates }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, currentForm]);

  if (!currentForm) return <Typography>No form selected.</Typography>;

  const handleChange = (field: FormField, value: any) => {
    setValues(v => ({ ...v, [field.id]: value }));
    setErrors(e => ({ ...e, [field.id]: validateField(field, value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: typeof errors = {};
    currentForm.fields.forEach(f => {
      newErrors[f.id] = validateField(f, values[f.id]);
    });
    setErrors(newErrors);
    if (Object.values(newErrors).every(e => !e)) {
      setSnackbarOpen(true);
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2}>{currentForm.name}</Typography>
      <form onSubmit={handleSubmit}>
        {currentForm.fields.map(field => (
          <Box key={field.id} mb={2}>
            {/* ...existing field rendering code... */}
            {field.type === 'text' && (
              <TextField
                label={field.label}
                value={values[field.id] || ''}
                onChange={e => handleChange(field, e.target.value)}
                fullWidth
                disabled={field.derived}
              />
            )}
            {field.type === 'number' && (
              <TextField
                label={field.label}
                type="number"
                value={values[field.id] || ''}
                onChange={e => handleChange(field, e.target.value)}
                fullWidth
                disabled={field.derived}
              />
            )}
            {field.type === 'textarea' && (
              <TextField
                label={field.label}
                value={values[field.id] || ''}
                onChange={e => handleChange(field, e.target.value)}
                fullWidth
                multiline
                rows={3}
                disabled={field.derived}
              />
            )}
            {field.type === 'select' && (
              <TextField
                select
                label={field.label}
                value={values[field.id] || ''}
                onChange={e => handleChange(field, e.target.value)}
                fullWidth
                disabled={field.derived}
              >
                {(field.options || []).map(opt => (
                  <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                ))}
              </TextField>
            )}
            {field.type === 'radio' && (
              <FormControl>
                <FormLabel>{field.label}</FormLabel>
                <RadioGroup
                  value={values[field.id] || ''}
                  onChange={e => handleChange(field, e.target.value)}
                  row
                >
                  {(field.options || []).map(opt => (
                    <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />
                  ))}
                </RadioGroup>
              </FormControl>
            )}
            {field.type === 'checkbox' && (
              <FormGroup row>
                {(field.options || []).length > 0 ? (
                  (field.options || []).map(opt => (
                    <FormControlLabel
                      key={opt}
                      control={
                        <Checkbox
                          checked={Array.isArray(values[field.id]) ? values[field.id].includes(opt) : false}
                          onChange={e => {
                            const arr = Array.isArray(values[field.id]) ? [...values[field.id]] : [];
                            if (e.target.checked) arr.push(opt);
                            else arr.splice(arr.indexOf(opt), 1);
                            handleChange(field, arr);
                          }}
                          disabled={field.derived}
                        />
                      }
                      label={opt}
                    />
                  ))
                ) : (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={!!values[field.id]}
                        onChange={e => handleChange(field, e.target.checked)}
                        disabled={field.derived}
                      />
                    }
                    label={field.label}
                  />
                )}
              </FormGroup>
            )}
            {field.type === 'date' && (
              <TextField
                label={field.label}
                type="date"
                value={values[field.id] || ''}
                onChange={e => handleChange(field, e.target.value)}
                fullWidth
                InputLabelProps={{ shrink: true }}
                disabled={field.derived}
              />
            )}
            {/* Show derived value if applicable */}
            {field.derived && (
              <Typography variant="caption" color="primary">
                Derived Value: {values[field.id]}
              </Typography>
            )}
            <ValidationMessages error={errors[field.id]} />
          </Box>
        ))}
        <Button type="submit" variant="contained">Submit</Button>
      </form>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" sx={{ width: '100%' }}>
          Your form was submitted successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
}