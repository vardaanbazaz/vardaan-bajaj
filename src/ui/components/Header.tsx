import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

const NAV_ITEMS: { to: string; label: string; isActive: (pathname: string) => boolean }[] = [
  { to: '/projects', label: 'Projects', isActive: (p) => p.startsWith('/projects') },
  { to: '/experience', label: 'Experience', isActive: (p) => p.startsWith('/experience') },
  { to: '/publications', label: 'Publications', isActive: (p) => p.startsWith('/publications') },
  { to: '/contact', label: 'Contact', isActive: (p) => p.startsWith('/contact') },
];

export const Header: React.FC = () => {
  const { pathname } = useLocation();

  return (
    // Below lg: name and toggle share row 1, the nav wraps deliberately on row 2. From lg: one row.
    <header className="page-x flex flex-wrap items-center justify-between gap-x-6 pt-9 lg:flex-nowrap">
      <Link to="/" className="order-1 py-2.5 font-heading text-[22px] font-semibold">
        Vardaan Bajaj
      </Link>
      <div className="order-2 lg:order-3 lg:ml-6">
        <ThemeToggle />
      </div>
      <nav
        aria-label="Primary"
        className="order-3 flex w-full flex-wrap gap-x-6 text-support text-muted sm:gap-x-9 lg:order-2 lg:ml-auto lg:w-auto"
      >
        {NAV_ITEMS.map((item) => {
          const active = item.isActive(pathname);
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`inline-block py-2.5 ${active ? 'text-text underline-inset' : ''}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
};

export default Header;
