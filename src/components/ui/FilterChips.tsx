import styles from './FilterChips.module.css';

interface FilterChipsProps<T> {
  /** Describes the group to screen readers. */
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** A row of filters where exactly one is active. */
export function FilterChips<T extends string | undefined>({
  label,
  options,
  value,
  onChange,
}: FilterChipsProps<T>) {
  return (
    <fieldset className={styles.group} aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value ?? 'all'}
          type="button"
          className={styles.chip}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </fieldset>
  );
}
