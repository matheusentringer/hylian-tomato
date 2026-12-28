import type { ReactNode } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useTranslation('guide');

  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <p>{t('footer.affiliation')}</p>
        <p>{t('footer.scope')}</p>
        <p>
          <Trans
            t={t}
            i18nKey="footer.sources"
            components={{
              dungeon: <SourceLink href="https://www.zeldadungeon.net/wiki/" />,
              cookbook: <SourceLink href="https://github.com/Oasiris/botw-cookbook" />,
              zeldaWiki: <SourceLink href="https://zeldawiki.wiki" />,
            }}
          />
        </p>
      </div>
    </footer>
  );
}

/** `Trans` fills in the link text, which comes from the language files. */
function SourceLink({ href, children }: { href: string; children?: ReactNode }) {
  return <a href={href}>{children}</a>;
}
