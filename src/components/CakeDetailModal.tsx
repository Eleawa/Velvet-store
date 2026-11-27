import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Clock } from 'energy-icons/icons/clock';
import { Close } from 'energy-icons/icons/close';
import { Egg } from 'energy-icons/icons/egg';
import { MilkCarton } from 'energy-icons/icons/milk-carton';
import { Thermometer } from 'energy-icons/icons/thermometer';
import { formatPrice } from '../config/shopConfig';
import { useCart } from '../context/CartContext';
import { gsap } from '../lib/gsap';
import type { MenuItem } from '../types/store';

interface CakeDetailModalProps {
  item: MenuItem;
  onClose: () => void;
}

export function CakeDetailModal({ item, onClose }: CakeDetailModalProps) {
  const { addItem } = useCart();
  const [selectedSizeId, setSelectedSizeId] = useState<'small' | 'medium' | 'large'>(
    item.sizes[0].id,
  );
  const [inscription, setInscription] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useGSAP(
    () => {
      if (!dialogRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          dialogRef.current,
          { opacity: 0, y: 16, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.25, ease: 'power2.out' },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [item.id] },
  );

  const activeSize =
    item.sizes.find((size) => size.id === selectedSizeId) ?? item.sizes[0];
  const activeImage = activeSize.image ?? item.image;
  const activeImageAlt = activeSize.imageAlt ?? item.imageAlt;

  useGSAP(
    () => {
      if (!photoRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          photoRef.current,
          { opacity: 0.45 },
          { opacity: 1, duration: 0.35, ease: 'power2.out' },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [activeImage] },
  );

  const handleAdd = () => {
    const cleanNote = inscription.trim();
    addItem({
      cartId: `${item.id}-${activeSize.id}${cleanNote ? `-${cleanNote.toLowerCase()}` : ''}`,
      type: 'menu',
      name: item.name,
      subtitle: activeSize.label,
      unitPrice: activeSize.price,
      image: activeImage,
      servings: activeSize.servings,
      inscription: cleanNote || undefined,
    });
    onClose();
  };

  return (
    <dialog
      open
      aria-modal="true"
      aria-labelledby="item-modal-title"
      className="fixed inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none items-center justify-center border-0 bg-transparent p-4 sm:p-6"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close item details backdrop"
        className="fixed inset-0 cursor-default bg-berry-deep/60 backdrop-blur-xs"
      />

      <div
        ref={dialogRef}
        className="relative z-10 grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-sand bg-meringue text-ink lg:grid-cols-12"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close item details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-meringue/90 text-ink hover:bg-cream"
        >
          <Close size={18} aria-hidden="true" />
        </button>

        <div className="bg-cream lg:col-span-5">
          <img
            ref={photoRef}
            key={activeImage}
            src={activeImage}
            alt={activeImageAlt}
            className="h-64 w-full object-cover sm:h-80 lg:h-full"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-7">
          <div>
            {item.tag && (
              <span
                className="inline-block rounded-full px-3 py-1 text-xs font-bold"
                style={{
                  backgroundColor: item.flavorTheme.tintBg,
                  color: item.flavorTheme.accentText,
                }}
              >
                {item.tag}
              </span>
            )}

            <h3
              id="item-modal-title"
              className="font-display mt-2.5 text-2xl font-extrabold text-ink"
            >
              {item.name}
            </h3>

            <p className="font-tasting mt-2.5 text-base leading-[1.6] text-ink-muted">
              {item.tastingNotes}
            </p>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-y border-sand/70 py-3 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1">
                <Thermometer size={14} className="text-berry" aria-hidden="true" />
                {item.servingTemp}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock size={14} className="text-honey" aria-hidden="true" />
                {item.leadTime}
              </span>
              <span className="inline-flex items-center gap-1">
                <Egg size={14} aria-hidden="true" />
                <MilkCarton size={14} aria-hidden="true" />
                {item.allergens.join(', ')}
              </span>
            </div>

            <div className="mt-4">
              <p className="text-xs font-bold text-ink">Select size</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {item.sizes.map((size) => {
                  const selected = size.id === activeSize.id;
                  const sizeThumb = size.image ?? item.image;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSelectedSizeId(size.id)}
                      className={`cursor-pointer overflow-hidden rounded-xl border p-2 text-left transition-colors ${
                        selected
                          ? 'border-berry bg-berry-soft/75 ring-1 ring-berry/40'
                          : 'border-sand bg-cream/40 hover:border-berry/50'
                      }`}
                    >
                      <img
                        src={sizeThumb}
                        alt={size.label}
                        className="mb-1.5 h-14 w-full rounded-lg object-cover"
                      />
                      <span className="block text-xs font-bold text-ink">
                        {size.label}
                      </span>
                      <span className="block text-[11px] text-ink-muted">
                        {size.servings}
                      </span>
                      <span className="mt-0.5 block text-sm font-extrabold text-berry">
                        {formatPrice(size.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="modal-plaque"
                className="block text-xs font-bold text-ink"
              >
                Free message on cake (optional)
              </label>
              <input
                id="modal-plaque"
                type="text"
                maxLength={32}
                value={inscription}
                onChange={(e) => setInscription(e.target.value)}
                placeholder="e.g. Happy Birthday Layla"
                className="mt-1.5 w-full rounded-xl border border-sand bg-cream/45 px-3.5 py-2 text-sm text-ink focus:border-berry focus:bg-meringue focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-sand/70 pt-4">
            <div>
              <p className="text-xs text-ink-muted">{activeSize.servings}</p>
              <p className="text-2xl font-extrabold text-berry">
                {formatPrice(activeSize.price)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="cursor-pointer rounded-full bg-berry px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-berry-dark"
            >
              Add to bag
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
