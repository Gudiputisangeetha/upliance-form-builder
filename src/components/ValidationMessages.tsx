

interface Props {
  error?: string | null;
}

export default function ValidationMessages({ error }: Props) {
  if (!error) return null;
  return <div style={{ color: 'red', fontSize: 13 }}>{error}</div>;
}