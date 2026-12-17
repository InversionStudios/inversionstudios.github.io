import type { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full border-t border-black/[0.07] bg-white text-[#111111]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold tracking-tight text-[#111111]">
            Inversion Studios Photography
          </span>
          <a
            href="mailto:inversionstudios75@gmail.com"
            className="text-xs text-[#555555] hover:text-[#2E3A67] transition-colors"
          >
            inversionstudios75@gmail.com
          </a>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#555555]"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('creations')}
            className="hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
          >
            Our Creations
          </button>
          <button
            type="button"
            onClick={() => onNavigate('orders')}
            className="hover:text-[#111111] transition-colors cursor-pointer whitespace-nowrap"
          >
            Orders
          </button>
          <span className="text-[#888888] whitespace-nowrap">
            © 2026 Inversion Studios
          </span>
        </nav>
      </div>
    </footer>
  );
}
