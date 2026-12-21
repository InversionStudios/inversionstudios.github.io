import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

export type PageId = 'home' | 'creations' | 'orders';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'creations', label: 'Our Creations' },
  { id: 'orders', label: 'Orders' },
];

const PRIMARY_BUTTON =
  'hover-lift min-h-[48px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

export default function Navbar({
  currentPage,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="nav fixed inset-x-0 top-0 z-50 w-full border-b border-line bg-page">
      <a
        href="#main"
        className="sr-only text-sm focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to photography
      </a>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap text-left text-sm font-semibold tracking-tight text-ink transition-colors hover:text-accent-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Inversion Studios
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-2.5 h-[2px] origin-left bg-accent transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark'
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-sm text-ink transition-colors duration-150 hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelect('orders')}
            className={`${PRIMARY_BUTTON} hidden md:inline-flex`}
          >
            Request a quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-sm text-ink transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-accent md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="menu-drop border-t border-line bg-page md:hidden">
          <nav aria-label="Mobile Navigation" className="wrap flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-accent-tint text-accent-ink'
                      : 'text-soft hover:bg-surface-2'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('orders')}
              className={`${PRIMARY_BUTTON} mt-2 inline-flex w-full`}
            >
              Request a quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
