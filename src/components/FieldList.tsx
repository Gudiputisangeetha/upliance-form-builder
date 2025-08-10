import type { FormField } from '../types/form';
import FieldEditor from './FieldEditor';
import { Box, Button } from '@mui/material';

interface Props {
  fields: FormField[];
  onChange: (fields: FormField[]) => void;
}

export default function FieldList({ fields, onChange }: Props) {
  const handleFieldChange = (idx: number, updated: FormField) => {
    const newFields = [...fields];
    newFields[idx] = updated;
    onChange(newFields);
  };

  const handleDelete = (idx: number) => {
    const newFields = fields.filter((_, i) => i !== idx);
    onChange(newFields);
  };

  const handleMove = (idx: number, dir: -1 | 1) => {
    const newFields = [...fields];
    const [removed] = newFields.splice(idx, 1);
    newFields.splice(idx + dir, 0, removed);
    onChange(newFields);
  };

  return (
    <Box>
      {fields.map((field, idx) => (
        <Box key={field.id} display="flex" alignItems="center">
          <FieldEditor
            field={field}
            onChange={f => handleFieldChange(idx, f)}
            onDelete={() => handleDelete(idx)}
            allFields={fields}
          />
          <Button
            disabled={idx === 0}
            onClick={() => handleMove(idx, -1)}
            aria-label={`Move field ${field.label || idx + 1} up`}
          >
            ↑
          </Button>
          <Button
            disabled={idx === fields.length - 1}
            onClick={() => handleMove(idx, 1)}
            aria-label={`Move field ${field.label || idx + 1} down`}
          >
            ↓
          </Button>
        </Box>
      ))}
    </Box>
  );
}