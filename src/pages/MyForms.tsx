import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';
import { setCurrentForm } from '../store/formSlice';
import { useNavigate } from 'react-router-dom';

export default function MyForms() {
  const forms = useSelector((state: RootState) => state.form.forms);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleClick = (formId: string) => {
    const form = forms.find(f => f.id === formId);
    if (form) {
      dispatch(setCurrentForm(form));
      navigate('/preview');
    }
  };

  return (
    <Box p={3}>
      <Typography variant="h5" mb={2}>My Forms</Typography>
      <List>
        {forms.map(form => (
          <ListItem key={form.id} onClick={() => handleClick(form.id)} component="button">
  <ListItemText
    primary={form.name}
    secondary={new Date(form.createdAt).toLocaleString()}
  />
</ListItem>
        ))}
      </List>
    </Box>
  );
}