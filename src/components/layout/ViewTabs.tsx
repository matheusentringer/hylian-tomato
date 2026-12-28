import { useTranslation } from 'react-i18next';
import { type ViewId, viewIds } from '../../features/guide/guideState';
import styles from './ViewTabs.module.css';

interface ViewTabsProps {
  view: ViewId;
  onChange: (view: ViewId) => void;
}

export function ViewTabs({ view, onChange }: ViewTabsProps) {
  const { t } = useTranslation('guide');

  return (
    <nav className={styles.tabs} aria-label={t('sections')}>
      {viewIds.map((id) => (
        <button
          key={id}
          type="button"
          className={styles.tab}
          aria-current={id === view ? 'page' : undefined}
          onClick={() => onChange(id)}
        >
          {t(`views.${id}`)}
        </button>
      ))}
    </nav>
  );
}
