import React from 'react';
import type { Locale } from '@/app/i18n/config';
import type { Messages } from '@/app/i18n/messages';
import LanguageSwitcher from './LanguageSwitcher';
import ToolsMenu from './ToolsMenu';
import { getHomeContent } from '@/app/content/localized';

const navItems = ['games', 'tools', 'exploring', 'notes', 'contact'] as const;

function EyeMark() {
  return (
    <svg className="site-mark-eye" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="none" stroke="var(--violet)" strokeWidth="2" />
      <ellipse cx="12" cy="12" rx="6.5" ry="5.5" fill="#F3D9B8" />
      <circle cx="12" cy="12" r="3.6" fill="#D9620F" />
      <circle cx="12" cy="12" r="1.8" fill="#0B0816" />
    </svg>
  );
}

export default function Header({ locale, nav, languageLabel }: {
  locale: Locale;
  nav: Messages['nav'];
  languageLabel: string;
}) {

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="site-mark" href={`/${locale}/`}>
          <EyeMark />
          <span>JUPITER THE WARLOCK</span>
        </a>

        <nav className="site-nav" aria-label={nav.label}>
          {navItems.map((item) => {
            if (item === 'tools') return <ToolsMenu key={item} label={nav.tools} items={getHomeContent(locale).tools} />;
            return (
              <a key={item} href={`/${locale}/#${item}`} className="nav-link">
                {nav[item]}
              </a>
            );
          })}
        </nav>

        <LanguageSwitcher label={languageLabel} />
      </div>
    </header>
  );
}
