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
              dungeon: <FooterLink href="https://www.zeldadungeon.net/wiki/" />,
              cookbook: <FooterLink href="https://github.com/Oasiris/botw-cookbook" />,
              zeldaWiki: <FooterLink href="https://zeldawiki.wiki" />,
            }}
          />
        </p>
        <p>
          <Trans
            t={t}
            i18nKey="footer.contact"
            components={{
              issues: (
                <FooterLink href="https://github.com/matheusentringer/hylian-tomato/issues" />
              ),
            }}
          />
        </p>
      </div>
    </footer>
  );
}

/** `Trans` fills in the link text, which comes from the language files. */
function FooterLink({ href, children }: { href: string; children?: ReactNode }) {
  return <a href={href}>{children}</a>;
}
