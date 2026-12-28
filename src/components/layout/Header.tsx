import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Logo } from '../icons/Logo';
import styles from './Header.module.css';

interface HeaderProps {
  gameSwitch: ReactNode;
  navigation: ReactNode;
}

export function Header({ gameSwitch, navigation }: HeaderProps) {
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <div className={styles.content}>
        {gameSwitch}
        <p className={styles.brand}>
          <Logo size={50} />
          {t('siteName')}
        </p>
        {navigation}
      </div>
    </header>
  );
}
