import { useState } from 'react';
import type { MouseEvent } from 'react';
import { CloseIcon, MenuIcon } from '../icons';
import type { TabKey } from '../ProductTabs/tabs';
import './Header.scss';

export interface HeaderNavItem {
  label: string;
  href: string;
  tab?: TabKey;
}

interface HeaderProps {
  onNavigate: (item: HeaderNavItem) => void;
}

const NAV_ITEMS: HeaderNavItem[] = [
  { label: 'Credit card', href: '#products', tab: 'about' },
  { label: 'Product', href: '#features', tab: 'about' },
  { label: 'Account', href: '#how-to-get', tab: 'about' },
  { label: 'Resources', href: '#products', tab: 'faq' },
];

export function Header({ onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLabel, setActiveLabel] = useState<string>('Credit card');

  const navigate = (item: HeaderNavItem, event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsMenuOpen(false);
    setActiveLabel(item.label);
    onNavigate(item);
  };

  return (
    <header className="header" id="top">
      <div className="header__container container">
        <a
          className="header__logo"
          href="#top"
          aria-label="NeoBank — back to top"
          onClick={(event) => navigate({ label: 'Credit card', href: '#top', tab: 'about' }, event)}
        >
          NeoBank
        </a>

        <nav
          className={`header__nav${isMenuOpen ? ' header__nav--open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <ul className="header__list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeLabel === item.label;
              return (
                <li className="header__item" key={item.label}>
                  <a
                    className={`header__link${isActive ? ' header__link--active' : ''}`}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => navigate(item, event)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            className="button button--primary header__button header__button--mobile"
            href="#application"
            onClick={(event) => navigate({ label: 'Online Bank', href: '#application' }, event)}
          >
            Online Bank
          </a>
        </nav>

        <div className="header__actions">
          <a
            className="button button--primary header__button"
            href="#application"
            onClick={(event) => navigate({ label: 'Online Bank', href: '#application' }, event)}
          >
            Online Bank
          </a>
          <button
            type="button"
            className="header__burger"
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  );
}
