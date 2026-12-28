import styles from './SearchField.module.css';

interface SearchFieldProps {
  /** Must match the `htmlFor` of the field's label. */
  id: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}

export function SearchField({ id, value, placeholder, onChange }: SearchFieldProps) {
  return (
    <input
      id={id}
      className={styles.input}
      type="search"
      autoComplete="off"
      value={value}
      placeholder={placeholder}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
