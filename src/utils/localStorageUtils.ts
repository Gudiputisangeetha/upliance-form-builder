const DEFAULT_STORAGE_KEY = 'upliance_forms';

export const saveFormsToStorage = (forms: any[], key: string = DEFAULT_STORAGE_KEY) => {
  localStorage.setItem(key, JSON.stringify(forms));
};

export const loadFormsFromStorage = (key: string = DEFAULT_STORAGE_KEY): any[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};
