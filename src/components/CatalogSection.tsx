import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Cake as CakeIcon } from 'energy-icons/icons/cake';
import { Clock } from 'energy-icons/icons/clock';
import { Cupcake } from 'energy-icons/icons/cupcake';
import { Gift } from 'energy-icons/icons/gift';
import { Heart } from 'energy-icons/icons/heart';
import { Leaf } from 'energy-icons/icons/leaf';
import { Search } from 'energy-icons/icons/search';
import { ShoppingCartPlus } from 'energy-icons/icons/shopping-cart-plus';
import { formatPrice } from '../config/shopConfig';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS } from '../data/cakes';
import { gsap } from '../lib/gsap';
import type { MenuCategory, MenuItem } from '../types/store';
import { CakeDoodles } from './CakeDoodles';

interface CatalogSectionProps {
  onSelectItem: (item: MenuItem) => void;
}

const TABS: {
  id: MenuCategory;
  label: string;
  activeClass: string;
  Icon: typeof CakeIcon;
}[] = [
  { id: 'all', label: 'All Menu', activeClass: 'bg-berry text-white', Icon: CakeIcon },
  { id: 'cakes', label: 'Whole Cakes', activeClass: 'bg-berry text-white', Icon: Cupcake },
  { id: 'jars-boxes', label: 'Jars & Gift Boxes', activeClass: 'bg-honey text-white', Icon: Gift },
  { id: 'gluten-friendly', label: 'Gluten-Friendly', activeClass: 'bg-pistachio text-white', Icon: Leaf },
];

export function CatalogSection({ onSelectItem }: CatalogSectionProps) {
  const { addItem } = useCart();
  const [activeTab, setActiveTab] = useState<MenuCategory>('all');
  const [query, setQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>(['pistachio-raspberry']);
  const [popId, setPopId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const visibleItems = useMemo(() => {
    const clean = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const catOk = activeTab === 'all' || item.category === activeTab;
      if (!catOk) return false;
      if (!clean) return true;
      return (
        item.name.toLowerCase().includes(clean) ||
        item.shortNote.toLowerCase().includes(clean)
      );
    });
  }, [activeTab, query]);

  // Smooth staggered GSAP card wave when scrolling in or switching category tabs
  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gridRef.current.querySelectorAll('[data-menu-card]');
      if (cards.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.48,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: gridRef, dependencies: [activeTab] },
  );

  const toggleSaved = (id: string, btnEl: HTMLButtonElement) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    gsap.fromTo(
      btnEl,
      { scale: 1.38 },
      { scale: 1, duration: 0.45, ease: 'elastic.out(1.2, 0.4)' },
    );
  };

  const handleQuickAdd = (item: MenuItem, btnEl: HTMLButtonElement) => {
    const base = item.sizes[0];
    addItem({
      cartId: `${item.id}-${base.id}`,
      type: 'menu',
      name: item.name,
      subtitle: base.label,
      unitPrice: base.price,
      image: item.image,
      servings: base.servings,
    });

    gsap.fromTo(
      btnEl,
      { scale: 0.92 },
      { scale: 1, duration: 0.45, ease: 'elastic.out(1.2, 0.45)' },
    );
    setPopId(item.id);
    window.setTimeout(() => {
      setPopId((curr) => (curr === item.id ? null : curr));
    }, 800);
  };

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-meringue py-16 sm:py-22"
    >
      <CakeDoodles variant="cream" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Weekly Bake Menu
            </h2>
            <p className="font-tasting mt-1.5 text-base text-ink-muted">
              Tap any item to choose a size and add a free chocolate message
              plaque.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted">
              <Search size={16} aria-hidden="true" />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search flavors..."
              aria-label="Search weekly menu"
              className="w-full rounded-full border border-sand bg-cream/60 py-2 pl-9 pr-4 text-sm text-ink placeholder:text-ink-muted/70 focus:border-berry focus:bg-meringue focus:outline-none"
            />
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="mt-6 flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const active = tab.id === activeTab;
            const Icon = tab.Icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 sm:text-sm ${
                  active
                    ? tab.activeClass
                    : 'border border-sand bg-cream/65 text-ink hover:border-berry hover:text-berry'
                }`}
              >
                <Icon size={15} weight="bold" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-sand bg-cream/50 px-6 py-10 text-center">
            <p className="text-sm font-bold text-ink">
              Nothing matches “{query}” in this filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveTab('all');
              }}
              className="mt-4 cursor-pointer rounded-full bg-berry px-5 py-2 text-xs font-bold text-white hover:bg-berry-dark"
            >
              Show full menu
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleItems.map((item) => {
              const saved = savedIds.includes(item.id);
              const isPopping = popId === item.id;
              return (
                <article
                  key={item.id}
                  data-menu-card
                  className="group flex flex-col overflow-hidden rounded-2xl border border-sand/80 bg-cream/35 transition-all duration-300 hover:-translate-y-1.5 hover:border-berry/45 hover:bg-meringue hover:shadow-lg"
                >
                  <div className="relative overflow-hidden bg-cream">
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="block w-full cursor-pointer text-left"
                    >
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="aspect-[4/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    </button>

                    {item.tag && (
                      <span
                        className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-2xs"
                        style={{
                          backgroundColor: item.flavorTheme.tintBg,
                          color: item.flavorTheme.accentText,
                        }}
                      >
                        {item.tag}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={(e) => toggleSaved(item.id, e.currentTarget)}
                      aria-label={
                        saved
                          ? `Remove ${item.name} from saved`
                          : `Save ${item.name}`
                      }
                      aria-pressed={saved}
                      className={`absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full backdrop-blur-xs transition-colors ${
                        saved
                          ? 'bg-berry text-white'
                          : 'bg-meringue/90 text-ink hover:text-berry'
                      }`}
                    >
                      <Heart
                        size={15}
                        weight={saved ? 'bold' : 'regular'}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-ink">
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="cursor-pointer text-left hover:text-berry"
                        >
                          {item.name}
                        </button>
                      </h3>
                      <span
                        className="shrink-0 rounded-full px-2.5 py-0.5 text-sm font-extrabold"
                        style={{
                          backgroundColor: item.flavorTheme.tintBg,
                          color: item.flavorTheme.accentText,
                        }}
                      >
                        {formatPrice(item.sizes[0].price)}
                      </span>
                    </div>

                    <p className="font-tasting mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {item.shortNote}
                    </p>

                    <div className="mt-3 flex items-center gap-3 text-[11px] font-medium text-ink-muted">
                      <span className="inline-flex items-center gap-1">
                        <Clock size={12} className="text-honey" aria-hidden="true" />
                        {item.leadTime}
                      </span>
                      <span>{item.sizes[0].servings}</span>
                    </div>

                    <div className="relative mt-auto flex items-center gap-2 pt-4">
                      {isPopping && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-2 left-1/3 rounded-full bg-pistachio px-2 py-0.5 text-[11px] font-extrabold text-white shadow-sm animate-bounce"
                        >
                          +1 Added!
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(item, e.currentTarget)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-berry px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-berry-dark"
                      >
                        <ShoppingCartPlus
                          size={15}
                          weight="bold"
                          aria-hidden="true"
                        />
                        Add {item.sizes[0].label}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectItem(item)}
                        className="cursor-pointer rounded-full border border-sand bg-meringue px-3.5 py-2.5 text-xs font-bold text-ink transition-colors hover:border-berry hover:text-berry"
                      >
                        Sizes
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
