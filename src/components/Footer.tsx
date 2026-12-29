import { ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="closing bg-[#0b1017] text-[#f5f1e8]">
      <div className="wrap py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-4">
            <img
              src="/assets/brand/aperture.png"
              alt=""
              aria-hidden="true"
              width={40}
              height={40}
              className="mt-1.5 h-9 w-9 shrink-0 select-none object-contain brightness-0 invert"
            />
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#d79a74]">
                Inversion Studios
              </p>
              <p className="mt-2 font-display text-[clamp(2.6rem,4.6vw,4.25rem)] leading-[0.9] tracking-[-0.015em]">
                Photography, from every angle.
              </p>
            </div>
          </div>

          <a
            href="mailto:inversionstudios75@gmail.com"
            translate="no"
            className="inline-flex min-h-[48px] w-fit shrink-0 items-center gap-2 self-start rounded-full border border-white/20 px-5 text-sm font-medium text-[#f5f1e8] transition-colors hover:border-white/45 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:self-auto"
          >
            inversionstudios75@gmail.com
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-white/60"
          >
            <a
              href="#main"
              className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Home
            </a>
            <a
              href="#our-creations"
              className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Our Creations
            </a>
            <a
              href="#orders"
              className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Orders
            </a>
            <span translate="no" className="whitespace-nowrap text-white/45">
              © 2026 Inversion Studios
            </span>
          </nav>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
            Real Estate Photography · Aerial · FPV · 3D
          </p>
        </div>
      </div>
    </footer>
  );
}
