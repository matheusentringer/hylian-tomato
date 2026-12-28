import type { ReactNode } from 'react';
import styles from './results.module.css';

/** The skip link and, on phones, the ingredient list bring the focus here. */
export const resultsHeadingId = 'results';

interface ResultsHeadingProps {
  children: ReactNode;
  accent?: boolean;
}

export function ResultsHeading({ children, accent = false }: ResultsHeadingProps) {
  return (
    <h1
      id={resultsHeadingId}
      tabIndex={-1}
      className={`${styles.heading} ${accent ? styles.accent : ''}`}
    >
      {children}
    </h1>
  );
}
