import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Cake } from 'energy-icons/icons/cake';
import { Candle } from 'energy-icons/icons/candle';
import { Crown } from 'energy-icons/icons/crown';
import { Cupcake } from 'energy-icons/icons/cupcake';
import { MessageCircle } from 'energy-icons/icons/message-circle';
import { Oven } from 'energy-icons/icons/oven';
import { Snowflake } from 'energy-icons/icons/snowflake';
import { Sparkles } from 'energy-icons/icons/sparkles';
import { Whisk } from 'energy-icons/icons/whisk';
import { SHOP_CONFIG, formatPrice } from '../config/shopConfig';
import { useCart } from '../context/CartContext';
import { CUSTOM_FLAVOR_COMBOS, CUSTOM_TIER_OPTIONS } from '../data/cakes';
import { gsap } from '../lib/gsap';
import type { CustomTierId } from '../types/store';
import { CakeDoodles } from './CakeDoodles';

/**
 * Simple 3-step Custom Cake Builder with distinct real studio cake photos
 * for every single size (6" Mini, 8" Party, Two-Tier 6" + 8") — zero zooming tricks!
 */
export function CustomCakeStudio() {
  const { addItem } = useCart();
  const [tierId, setTierId] = useState<CustomTierId>('8in');
  const [flavorId, setFlavorId] = useState(CUSTOM_FLAVOR_COMBOS[0].id);
  const [inscription, setInscription] = useState('Happy Birthday');
  const [styleNote, setStyleNote] = useState('');
  const [viewMode, setViewMode] = useState<'finished' | 'inside'>('finished');
  const stageRef = useRef<HTMLDivElement>(null);

  const tier = useMemo(
    () =>
      CUSTOM_TIER_OPTIONS.find((item) => item.id === tierId) ??
      CUSTOM_TIER_OPTIONS[0],
    [tierId],
  );

  const flavor = useMemo(
    () =>
      CUSTOM_FLAVOR_COMBOS.find((item) => item.id === flavorId) ??
      CUSTOM_FLAVOR_COMBOS[0],
    [flavorId],
  );

  const tierPhoto = flavor.imagesByTier[tierId];
  const totalPrice = tier.basePrice + flavor.upcharge;

  // Clean crossfade + slide settle when switching size photo, flavor photo, or Finished/Inside view (always scale: 1)
  useGSAP(
    () => {
      if (!stageRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-real-preview]',
          { opacity: 0.45, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: 'power2.out',
          },
        );
      });
      return () => mm.revert();
    },
    { scope: stageRef, dependencies: [tierId, flavorId, viewMode] },
  );

  const handleAddToBag = (btnEl: HTMLButtonElement) => {
    const cleanNote = inscription.trim();
    const cleanStyle = styleNote.trim();
    const subtitleParts = [flavor.label];
    if (cleanStyle) subtitleParts.push(`Style: ${cleanStyle}`);

    addItem({
      cartId: `custom-${tier.id}-${flavor.id}-${cleanNote.toLowerCase()}-${cleanStyle.toLowerCase()}`,
      type: 'custom',
      name: `Custom ${tier.label}`,
      subtitle: subtitleParts.join(' | '),
      unitPrice: totalPrice,
      image: tierPhoto.src,
      inscription: cleanNote || undefined,
      servings: tier.servings,
    });

    gsap.fromTo(
      btnEl,
      { scale: 0.93 },
      { scale: 1, duration: 0.45, ease: 'elastic.out(1.2, 0.45)' },
    );
  };

  const whatsappText = encodeURIComponent(
    [
      `Hi ${SHOP_CONFIG.brandName}! I would like to order a custom cake:`,
      `- Size: ${tier.label} (${tier.servings})`,
      `- Flavor: ${flavor.label}`,
      inscription.trim() ? `- Message on cake: "${inscription.trim()}"` : null,
      styleNote.trim() ? `- Colors / style inspo: ${styleNote.trim()}` : null,
      `- Estimated price: ${formatPrice(totalPrice)}`,
    ]
      .filter(Boolean)
      .join('\n'),
  );

  const activePhotoSrc =
    viewMode === 'finished' ? tierPhoto.src : flavor.insideImage;
  const activePhotoAlt =
    viewMode === 'finished' ? tierPhoto.alt : flavor.insideAlt;

  return (
    <section
      id="custom"
      className="relative overflow-hidden border-y border-sand/80 bg-pistachio-wash py-16 sm:py-22"
    >
      <CakeDoodles variant="pistachio" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Design your own celebration cake
          </h2>
          <p className="font-tasting mt-2 text-base text-ink-muted">
            Pick a size, real studio flavor, and cake message to preview each
            size in real photography, then add to your bag or send via WhatsApp.
          </p>
        </div>

        <div className="mt-9 grid items-start gap-8 lg:grid-cols-12">
          {/* Left: 100% Real Photographic Cake Preview Card */}
          <div
            ref={stageRef}
            className="rounded-3xl border border-sand bg-meringue p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label="Cake preview view"
                className="inline-flex rounded-full bg-cream p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'finished'}
                  onClick={() => setViewMode('finished')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    viewMode === 'finished'
                      ? 'bg-berry text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Cake size={13} weight="bold" aria-hidden="true" />
                  Finished look
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'inside'}
                  onClick={() => setViewMode('inside')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    viewMode === 'inside'
                      ? 'bg-berry text-white'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Cupcake size={13} weight="bold" aria-hidden="true" />
                  Inside layers
                </button>
              </div>
              <span className="rounded-full bg-pistachio-soft px-3 py-1 text-xs font-bold text-pistachio">
                {tier.servings}
              </span>
            </div>

            {/* Distinct Real Studio Photo per Size + Live Couverture Plaque */}
            <div className="relative mt-4 overflow-hidden rounded-2xl bg-cream">
              <img
                key={`${flavor.id}-${tierId}-${viewMode}`}
                data-real-preview
                src={activePhotoSrc}
                alt={activePhotoAlt}
                className="aspect-[4/4] w-full object-cover"
              />

              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-meringue/92 px-3 py-1 text-xs font-bold text-berry shadow-xs backdrop-blur-xs">
                {tier.tiers === 2 ? (
                  <Crown size={13} weight="bold" className="text-honey" aria-hidden="true" />
                ) : (
                  <Cake size={13} weight="bold" className="text-honey" aria-hidden="true" />
                )}
                {tier.label}
              </span>

              {inscription.trim() && viewMode === 'finished' && (
                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center">
                  <div className="inline-flex items-center gap-2 rounded-xl border border-honey-light/55 bg-berry-deep/92 px-4 py-2 text-cream shadow-lg backdrop-blur-xs">
                    <Candle
                      size={14}
                      weight="bold"
                      className="shrink-0 text-honey-light"
                      aria-hidden="true"
                    />
                    <span className="font-tasting text-sm italic tracking-wide text-cream">
                      {inscription.trim().slice(0, 24)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <ul className="mt-4 space-y-2 rounded-2xl bg-cream/75 p-3.5 text-xs text-ink">
              <li className="flex items-start gap-2">
                <Oven size={14} weight="bold" className="mt-0.5 shrink-0 text-honey" aria-hidden="true" />
                <span>
                  <strong>Sponge:</strong> {flavor.spongeNote}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Whisk size={14} weight="bold" className="mt-0.5 shrink-0 text-berry" aria-hidden="true" />
                <span>
                  <strong>Filling:</strong> {flavor.fillingNote}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Snowflake size={14} weight="bold" className="mt-0.5 shrink-0 text-pistachio" aria-hidden="true" />
                <span>
                  <strong>Finish:</strong> {flavor.finishNote}
                </span>
              </li>
            </ul>

            <div className="mt-4 flex items-baseline justify-between border-t border-sand/70 pt-4">
              <div>
                <p className="text-xs font-semibold text-ink-muted">
                  {tier.label} - {flavor.label}
                </p>
                <p className="text-2xl font-extrabold text-berry">
                  {formatPrice(totalPrice)}
                </p>
              </div>
              <span className="text-xs font-medium text-ink-muted">
                48h notice
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={(e) => handleAddToBag(e.currentTarget)}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-berry px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-berry-dark"
              >
                <Cake size={17} weight="bold" aria-hidden="true" />
                Add custom cake to bag
              </button>

              <a
                href={`https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-2.5 text-xs font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                <MessageCircle size={16} weight="bold" aria-hidden="true" />
                Send custom request via WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Simple 3-Step Controls */}
          <div className="space-y-7 lg:col-span-7">
            <fieldset>
              <legend className="flex items-center gap-2 text-base font-bold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-berry-soft text-berry">
                  <Cake size={15} weight="bold" aria-hidden="true" />
                </span>
                1. Choose cake size
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {CUSTOM_TIER_OPTIONS.map((option) => {
                  const active = option.id === tierId;
                  const optionThumb = flavor.imagesByTier[option.id].src;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTierId(option.id)}
                      className={`cursor-pointer overflow-hidden rounded-2xl border p-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                        active
                          ? 'border-berry bg-meringue ring-1 ring-berry shadow-sm'
                          : 'border-sand bg-meringue/80 hover:border-berry/50'
                      }`}
                    >
                      <img
                        src={optionThumb}
                        alt={option.label}
                        className="mb-2.5 aspect-[4/3] w-full rounded-xl object-cover"
                      />
                      <span className="block text-sm font-bold text-ink">
                        {option.label}
                      </span>
                      <div className="mt-1 flex items-baseline justify-between gap-2">
                        <span className="text-xs text-ink-muted">
                          {option.servings}
                        </span>
                        <span className="text-sm font-extrabold text-berry">
                          {formatPrice(option.basePrice)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="flex items-center gap-2 text-base font-bold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-honey-wash text-honey">
                  <Whisk size={15} weight="bold" aria-hidden="true" />
                </span>
                2. Pick flavor & finish
              </legend>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {CUSTOM_FLAVOR_COMBOS.map((combo) => {
                  const active = combo.id === flavorId;
                  return (
                    <button
                      key={combo.id}
                      type="button"
                      aria-label={combo.label}
                      aria-pressed={active}
                      onClick={() => setFlavorId(combo.id)}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                        active
                          ? 'border-berry bg-meringue ring-1 ring-berry shadow-sm'
                          : 'border-sand bg-meringue/80 hover:border-berry/50'
                      }`}
                    >
                      <img
                        src={combo.thumbnail}
                        alt={combo.label}
                        className="h-14 w-14 shrink-0 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-bold text-ink">
                            {combo.label}
                          </span>
                          {combo.upcharge > 0 && (
                            <span className="shrink-0 text-xs font-bold text-ink-muted">
                              +{formatPrice(combo.upcharge)}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs text-ink-muted">
                          {combo.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="rounded-2xl border border-sand bg-meringue p-5">
              <p className="flex items-center gap-2 text-base font-bold text-ink">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-pistachio-soft text-pistachio">
                  <Sparkles size={15} weight="bold" aria-hidden="true" />
                </span>
                3. Message & color notes
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="custom-plaque-text"
                    className="block text-xs font-bold text-ink"
                  >
                    Writing on cake (free)
                  </label>
                  <input
                    id="custom-plaque-text"
                    type="text"
                    maxLength={24}
                    value={inscription}
                    onChange={(e) => setInscription(e.target.value)}
                    placeholder="e.g. Happy Birthday Maya"
                    className="mt-1.5 w-full rounded-xl border border-sand bg-cream/55 px-3.5 py-2.5 text-sm text-ink focus:border-berry focus:bg-meringue focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-style-note"
                    className="block text-xs font-bold text-ink"
                  >
                    Color palette or inspo note (optional)
                  </label>
                  <input
                    id="custom-style-note"
                    type="text"
                    maxLength={70}
                    value={styleNote}
                    onChange={(e) => setStyleNote(e.target.value)}
                    placeholder="e.g. Pastel pink vintage piping, satin bows"
                    className="mt-1.5 w-full rounded-xl border border-sand bg-cream/55 px-3.5 py-2.5 text-sm text-ink focus:border-berry focus:bg-meringue focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
