import type { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <div className="closing-legal flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
        <span className="text-sm font-semibold tracking-tight text-ink">
          Inversion Studios Photography
        </span>
        <a
          href="mailto:inversionstudios75@gmail.com"
          className="inline-flex min-h-[44px] items-center self-start text-sm text-muted underline decoration-transparent underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:self-auto"
        >
          inversionstudios75@gmail.com
        </a>
      </div>

      <nav
        aria-label="Footer Navigation"
        className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-muted"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => onNavigate('creations')}
          className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Our Creations
        </button>
        <button
          type="button"
          onClick={() => onNavigate('orders')}
          className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Orders
        </button>
        <span className="whitespace-nowrap text-muted">© 2026 Inversion Studios</span>
      </nav>
    </div>
  );
}
