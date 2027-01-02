import { memo, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export type PageId = 'home' | 'creations' | 'orders';

interface NavbarProps {
  currentPage: PageId;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#main' },
  { id: 'creations', label: 'Our Creations', href: '#our-creations' },
  { id: 'orders', label: 'Orders', href: '#orders' },
];

const PRIMARY_BUTTON =
  'hover-lift min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-[0.8125rem] font-semibold text-white hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

function Navbar({
  currentPage,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="nav nav-bar fixed inset-x-0 top-0 z-50 w-full border-b border-line/80">
      <a
        href="#main"
        className="sr-only text-sm focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to photography
      </a>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a
          href="#main"
          translate="no"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2.5 text-left text-ink transition-colors hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <img
            src="/assets/brand/aperture.png"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            className="logo-mark nav-logo-mark h-7 w-7 shrink-0 select-none object-contain"
          />
          <span className="flex flex-col">
            <span className="whitespace-nowrap text-[11px] font-bold uppercase leading-none tracking-[0.17em] sm:text-[12px]">
              Inversion Studios
            </span>
            <span className="mt-1.5 hidden font-mono text-[9px] font-medium uppercase leading-none tracking-[0.2em] text-muted sm:block">
              Photography
            </span>
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-2 h-px origin-left bg-copper transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-sm text-ink transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>

          <a
            href="#orders"
            className={`${PRIMARY_BUTTON} hidden md:inline-flex`}
          >
            Request a quote
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-sm text-ink transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="menu-drop border-t border-line bg-page md:hidden">
          <nav
            id="mobile-nav"
            aria-label="Mobile Navigation"
            className="wrap flex flex-col gap-1 py-4"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-xl px-3 text-left text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isActive
                      ? 'bg-accent-tint text-accent-ink'
                      : 'text-soft hover:bg-surface-2'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <a
              href="#orders"
              onClick={() => setMobileMenuOpen(false)}
              className={`${PRIMARY_BUTTON} mt-2 inline-flex w-full`}
            >
              Request a quote
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

export default memo(Navbar);
