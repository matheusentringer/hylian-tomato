import styles from './SkipLink.module.css';

interface SkipLinkProps {
  /** Must accept focus, for example with `tabIndex={-1}`. */
  targetId: string;
  children: string;
}

/** Lets keyboard users jump over the controls that come before the content. */
export function SkipLink({ targetId, children }: SkipLinkProps) {
  return (
    <a
      className={styles.link}
      href={`#${targetId}`}
      onClick={(event) => {
        // The page address is only for the visitor's choices.
        event.preventDefault();
        document.getElementById(targetId)?.focus();
      }}
    >
      {children}
    </a>
  );
}
