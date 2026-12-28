import type { ComponentProps } from 'react';
import styles from './TextButton.module.css';

/** A button that looks like a link, for secondary actions. */
export function TextButton(props: Omit<ComponentProps<'button'>, 'className' | 'type'>) {
  return <button {...props} type="button" className={styles.button} />;
}
