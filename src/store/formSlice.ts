import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { FormSchema } from '../types/form';
import { loadFormsFromStorage, saveFormsToStorage } from '../utils/localStorageUtils';

interface FormState {
  forms: FormSchema[];
  currentForm: FormSchema | null;
}

const initialState: FormState = {
  forms: loadFormsFromStorage(),
  currentForm: null,
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setCurrentForm(state, action: PayloadAction<FormSchema | null>) {
      state.currentForm = action.payload;
    },
    addForm(state, action: PayloadAction<FormSchema>) {
      state.forms.push(action.payload);
      saveFormsToStorage(state.forms);
    },
    setForms(state, action: PayloadAction<FormSchema[]>) {
      state.forms = action.payload;
      saveFormsToStorage(state.forms);
    },
    updateCurrentForm(state, action: PayloadAction<FormSchema>) {
      state.currentForm = action.payload;
    },
  },
});

export const { setCurrentForm, addForm, setForms, updateCurrentForm } = formSlice.actions;
export default formSlice.reducer;