import { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Divider,
  Snackbar,
  Alert,
} from '@mui/material';
import { v4 as uuidv4 } from 'uuid';
import type { FormField, FormSchema } from '../types/form';
import FieldList from '../components/FieldList';
import { useDispatch } from 'react-redux';
import { addForm } from '../store/formSlice';

export default function CreateForm() {
  const [fields, setFields] = useState<FormField[]>([]);
  const [open, setOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const dispatch = useDispatch();

  const handleAddField = () => {
    setFields([
      ...fields,
      {
        id: uuidv4(),
        type: 'text',
        label: '',
        required: false,
      } as FormField,
    ]);
  };

  const handleSave = () => {
    if (!formName.trim()) return;
    const form: FormSchema = {
      id: uuidv4(),
      name: formName,
      createdAt: new Date().toISOString(),
      fields,
    };
    dispatch(addForm(form));
    setFields([]);
    setFormName('');
    setOpen(false);
    setSnackbarOpen(true);
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="flex-start"
      minHeight="80vh"
      bgcolor="#f5f6fa"
      py={4}
    >
      <Paper elevation={3} sx={{ p: 4, minWidth: 420, width: '100%', maxWidth: 800 }}>
        <Typography variant="h4" mb={2} fontWeight={600} color="primary.main">
          Create a New Form
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <Box mb={3}>
          <TextField
            label="Form Name"
            value={formName}
            onChange={e => setFormName(e.target.value)}
            fullWidth
            size="medium"
            sx={{ mb: 2 }}
          />
        </Box>
        <Typography variant="h6" mb={1} color="text.secondary">
          Fields
        </Typography>
        <FieldList fields={fields} onChange={setFields} />
        <Box display="flex" gap={2} mt={3}>
          <Button variant="outlined" onClick={handleAddField} size="large">
            Add Field
          </Button>
          <Button
            variant="contained"
            size="large"
            disabled={fields.length === 0 || !formName.trim()}
            onClick={() => setOpen(true)}
          >
            Save Form
          </Button>
        </Box>
        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>Save Form</DialogTitle>
          <DialogContent>
            <Typography>
              Are you sure you want to save this form?
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={!formName.trim()}>Save</Button>
          </DialogActions>
        </Dialog>
        <Snackbar
          open={snackbarOpen}
          autoHideDuration={3000}
          onClose={() => setSnackbarOpen(false)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={() => setSnackbarOpen(false)} severity="success" sx={{ width: '100%' }}>
            Form saved successfully!
          </Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
}