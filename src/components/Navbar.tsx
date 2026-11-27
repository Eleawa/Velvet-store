import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Bag } from 'energy-icons/icons/bag';
import { Cake } from 'energy-icons/icons/cake';
import { Candle } from 'energy-icons/icons/candle';
import { Close } from 'energy-icons/icons/close';
import { Cupcake } from 'energy-icons/icons/cupcake';
import { Menu } from 'energy-icons/icons/menu';
import { MessageCircle } from 'energy-icons/icons/message-circle';
import { Star } from 'energy-icons/icons/star';
import { SHOP_CONFIG } from '../config/shopConfig';
import { useCart } from '../context/CartContext';
import { gsap } from '../lib/gsap';

const NAV_LINKS = [
  { href: '#menu', label: 'Menu', Icon: Cupcake },
  { href: '#custom', label: 'Custom cake', Icon: Candle },
  { href: '#reviews', label: 'Reviews', Icon: Star },
  { href: '#order-info', label: 'How to order', Icon: MessageCircle },
];

export function Navbar() {
  const { totalCount, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const bagBtnRef = useRef<HTMLButtonElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);
  const prevCountRef = useRef(totalCount);

  useGSAP(
    () => {
      if (totalCount <= prevCountRef.current) {
        prevCountRef.current = totalCount;
        return;
      }
      prevCountRef.current = totalCount;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!bagBtnRef.current) return;
        gsap
          .timeline()
          .to(bagBtnRef.current, {
            scale: 1.18,
            rotation: -5,
            duration: 0.14,
            ease: 'power2.out',
          })
          .to(bagBtnRef.current, {
            scale: 1,
            rotation: 4,
            duration: 0.14,
            ease: 'power2.inOut',
          })
          .to(bagBtnRef.current, {
            rotation: 0,
            duration: 0.35,
            ease: 'elastic.out(1.2, 0.4)',
          });
      });
      return () => mm.revert();
    },
    { dependencies: [totalCount] },
  );

  const handleLogoHover = () => {
    if (!logoRef.current) return;
    gsap.fromTo(
      logoRef.current,
      { rotation: -12, scale: 1.12 },
      { rotation: 0, scale: 1, duration: 0.55, ease: 'elastic.out(1.1, 0.45)' },
    );
  };

  return (
    <header className="sticky top-0 z-40 border-b border-sand/70 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-18 sm:px-8">
        <a
          href="#top"
          onMouseEnter={handleLogoHover}
          className="inline-flex min-w-0 items-center gap-2.5 text-ink no-underline"
        >
          <span
            ref={logoRef}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-berry text-cream"
          >
            <Cake size={18} weight="bold" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-display text-base font-extrabold leading-tight text-ink sm:text-lg">
              {SHOP_CONFIG.brandName}
            </span>
            <span className="hidden text-[11px] font-medium text-ink-muted sm:block">
              {SHOP_CONFIG.instagramHandle}
            </span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const Icon = link.Icon;
            return (
              <a
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted transition-colors hover:text-berry"
              >
                <Icon
                  size={15}
                  className="text-honey transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-115"
                  aria-hidden="true"
                />
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            ref={bagBtnRef}
            type="button"
            onClick={openDrawer}
            aria-label={`Open order bag with ${totalCount} items`}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-berry px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-berry-dark sm:text-sm"
          >
            <Bag size={16} weight="bold" aria-hidden="true" />
            <span>Bag</span>
            <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-xs font-extrabold leading-none">
              {totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-sand bg-meringue text-ink md:hidden"
          >
            {mobileOpen ? (
              <Close size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile menu"
          className="border-t border-sand bg-cream px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const Icon = link.Icon;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink hover:bg-cream-deep"
                  >
                    <Icon size={16} className="text-berry" aria-hidden="true" />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
