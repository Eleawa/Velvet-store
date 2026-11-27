import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Bag } from 'energy-icons/icons/bag';
import { Calendar } from 'energy-icons/icons/calendar';
import { Check } from 'energy-icons/icons/check';
import { CheckCircle } from 'energy-icons/icons/check-circle';
import { Close } from 'energy-icons/icons/close';
import { Copy } from 'energy-icons/icons/copy';
import { ElectricVan } from 'energy-icons/icons/electric-van';
import { MessageCircle } from 'energy-icons/icons/message-circle';
import { Minus } from 'energy-icons/icons/minus';
import { Plus } from 'energy-icons/icons/plus';
import { Store } from 'energy-icons/icons/store';
import { Trash } from 'energy-icons/icons/trash';
import { SHOP_CONFIG, formatPrice } from '../config/shopConfig';
import { useCart } from '../context/CartContext';
import { gsap } from '../lib/gsap';
import type { FulfillmentMethod } from '../types/store';

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().split('T')[0];
}

/**
 * Instagram-shop-friendly Order Bag Drawer:
 * Supports 1-tap Order via WhatsApp, 1-click Copy for Instagram DM, and instant reservation.
 */
export function CartDrawer() {
  const {
    items,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('pickup');
  const [orderDate, setOrderDate] = useState(getDefaultDate);
  const [customerName, setCustomerName] = useState('');
  const [copiedDm, setCopiedDm] = useState(false);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const panelRef = useRef<HTMLDivElement>(null);

  const deliveryFee =
    fulfillment === 'delivery'
      ? subtotal >= SHOP_CONFIG.freeDeliveryOver
        ? 0
        : SHOP_CONFIG.deliveryFee
      : 0;
  const orderTotal = subtotal + deliveryFee;

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeDrawer();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  useGSAP(
    () => {
      if (!isDrawerOpen || !panelRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          panelRef.current,
          { xPercent: 100 },
          { xPercent: 0, duration: 0.3, ease: 'power3.out' },
        );
      });
      return () => mm.revert();
    },
    { dependencies: [isDrawerOpen] },
  );

  if (!isDrawerOpen) return null;

  const buildOrderMessage = () => {
    const lines = [
      `Hi ${SHOP_CONFIG.brandName}! New cake order${customerName.trim() ? ` from ${customerName.trim()}` : ''}:`,
      '',
      ...items.map(
        (item) =>
          `- ${item.quantity}x ${item.name} (${item.subtitle}) - ${formatPrice(item.unitPrice * item.quantity)}${
            item.inscription ? ` | Plaque: "${item.inscription}"` : ''
          }`,
      ),
      '',
      `Fulfillment: ${fulfillment === 'pickup' ? 'Studio Pickup (Free)' : `Local Delivery (${deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)})`}`,
      `Preferred date: ${orderDate}`,
      `Total: ${formatPrice(orderTotal)}`,
    ];
    return lines.join('\n');
  };

  const whatsappUrl = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildOrderMessage(),
  )}`;

  const handleCopyForDm = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopiedDm(true);
      window.setTimeout(() => setCopiedDm(false), 3000);
    } catch {
      setCopiedDm(false);
    }
  };

  const handleDirectReserve = () => {
    setConfirmedRef(`VC-${Math.floor(1000 + Math.random() * 9000)}`);
    setConfirmedTotal(orderTotal);
    clearCart();
  };

  return (
    <dialog
      open
      aria-modal="true"
      aria-label="Order bag"
      className="fixed inset-0 z-50 m-0 flex h-full max-h-none w-full max-w-none justify-end border-0 bg-transparent p-0"
    >
      <button
        type="button"
        onClick={closeDrawer}
        aria-label="Close bag backdrop"
        className="fixed inset-0 cursor-default bg-berry-deep/55 backdrop-blur-xs"
      />

      <div
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-meringue text-ink shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-sand bg-cream px-5 py-4">
          <div className="flex items-center gap-2">
            <Bag size={19} weight="bold" className="text-berry" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-ink">
              Your order bag
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink hover:bg-cream-deep"
          >
            <Close size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmedRef ? (
            <div className="rounded-2xl border border-sand bg-cream p-5">
              <div className="flex items-center gap-2 text-pistachio">
                <CheckCircle size={24} weight="bold" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-ink">
                  Order slot reserved
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Reference <strong className="text-ink">{confirmedRef}</strong> (
                {formatPrice(confirmedTotal)}) is held for{' '}
                <strong className="text-ink">{orderDate}</strong>. We will
                confirm pickup or delivery details shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmedRef(null);
                  closeDrawer();
                }}
                className="mt-5 cursor-pointer rounded-full bg-berry px-5 py-2.5 text-xs font-bold text-white hover:bg-berry-dark"
              >
                Back to menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-cream text-berry">
                <Bag size={26} aria-hidden="true" />
              </span>
              <p className="mt-3.5 text-base font-bold text-ink">
                Your bag is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-ink-muted">
                Add cakes or solo jars from the menu, then send your order in 1
                tap via WhatsApp or Instagram DM.
              </p>
              <div className="mt-5 flex gap-2">
                <a
                  href="#menu"
                  onClick={closeDrawer}
                  className="rounded-full bg-berry px-4 py-2 text-xs font-bold text-white hover:bg-berry-dark"
                >
                  Browse menu
                </a>
                <a
                  href="#custom"
                  onClick={closeDrawer}
                  className="rounded-full border border-berry px-4 py-2 text-xs font-bold text-berry hover:bg-berry-soft"
                >
                  Custom cake
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <ul className="divide-y divide-sand/70">
                {items.map((item) => (
                  <li key={item.cartId} className="flex gap-3.5 py-3.5 first:pt-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-18 w-18 shrink-0 rounded-xl border border-sand/60 object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-ink">
                          {item.name}
                        </h3>
                        <span className="text-sm font-extrabold text-berry">
                          {formatPrice(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {item.subtitle}
                      </p>
                      {item.inscription && (
                        <p className="font-tasting mt-0.5 text-xs italic text-berry">
                          Message: “{item.inscription}”
                        </p>
                      )}

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-sand">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartId, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center text-ink hover:text-berry"
                          >
                            <Minus size={12} aria-hidden="true" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-bold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.cartId, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center text-ink hover:text-berry"
                          >
                            <Plus size={12} aria-hidden="true" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.cartId)}
                          aria-label={`Remove ${item.name}`}
                          className="inline-flex cursor-pointer items-center gap-1 text-xs text-ink-muted hover:text-berry"
                        >
                          <Trash size={13} aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="space-y-3.5 border-t border-sand/80 pt-4">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-left text-xs font-bold transition-colors ${
                      fulfillment === 'pickup'
                        ? 'border-berry bg-berry-soft/75 text-berry'
                        : 'border-sand text-ink-muted hover:border-berry/50'
                    }`}
                  >
                    <Store size={16} aria-hidden="true" />
                    <span>
                      Studio Pickup
                      <span className="block font-normal">Free</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border p-2.5 text-left text-xs font-bold transition-colors ${
                      fulfillment === 'delivery'
                        ? 'border-berry bg-berry-soft/75 text-berry'
                        : 'border-sand text-ink-muted hover:border-berry/50'
                    }`}
                  >
                    <ElectricVan size={16} aria-hidden="true" />
                    <span>
                      Local Delivery
                      <span className="block font-normal">
                        {subtotal >= SHOP_CONFIG.freeDeliveryOver
                          ? 'Free'
                          : formatPrice(SHOP_CONFIG.deliveryFee)}
                      </span>
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="drawer-name"
                      className="block text-xs font-bold text-ink"
                    >
                      Your name
                    </label>
                    <input
                      id="drawer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Maya"
                      className="mt-1 w-full rounded-xl border border-sand px-3 py-2 text-xs text-ink focus:border-berry focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="drawer-date"
                      className="flex items-center gap-1 text-xs font-bold text-ink"
                    >
                      <Calendar size={12} aria-hidden="true" />
                      Preferred date
                    </label>
                    <input
                      id="drawer-date"
                      type="date"
                      value={orderDate}
                      onChange={(e) => setOrderDate(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-sand px-3 py-2 text-xs text-ink focus:border-berry focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && !confirmedRef && (
          <div className="border-t border-sand bg-cream px-5 py-4">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-ink-muted">
                Total ({fulfillment === 'pickup' ? 'Free pickup' : deliveryFee === 0 ? 'Free delivery' : `+${formatPrice(deliveryFee)} delivery`})
              </span>
              <span className="text-xl font-extrabold text-berry">
                {formatPrice(orderTotal)}
              </span>
            </div>

            {/* 3 Frictionless Checkout Channels for Small Instagram Shops */}
            <div className="mt-3.5 space-y-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-bold text-white transition-opacity hover:opacity-92"
              >
                <MessageCircle size={17} weight="bold" aria-hidden="true" />
                Order via WhatsApp
              </a>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleCopyForDm}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-berry bg-meringue px-3 py-2.5 text-xs font-bold text-berry transition-colors hover:bg-berry-soft"
                >
                  {copiedDm ? (
                    <>
                      <Check size={14} weight="bold" aria-hidden="true" />
                      Copied for IG DM!
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      Copy for IG DM
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDirectReserve}
                  className="cursor-pointer rounded-full bg-berry px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-berry-dark"
                >
                  Reserve slot
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
