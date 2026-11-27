import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Bag } from 'energy-icons/icons/bag';
import { Cake } from 'energy-icons/icons/cake';
import { Clock } from 'energy-icons/icons/clock';
import { ElectricVan } from 'energy-icons/icons/electric-van';
import { MapPin } from 'energy-icons/icons/map-pin';
import { MessageCircle } from 'energy-icons/icons/message-circle';
import { SHOP_CONFIG } from '../config/shopConfig';
import { INSTAGRAM_MOMENTS } from '../data/cakes';
import { gsap } from '../lib/gsap';
import { CakeDoodles } from './CakeDoodles';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Animated How-to-Order + Playful Instagram Gallery + Clean Berry Footer
 */
export function Footer() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-step-card]', {
          y: 26,
          opacity: 0,
          duration: 0.52,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('[data-ig-photo]', {
          y: 22,
          scale: 0.95,
          opacity: 0,
          duration: 0.48,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '[data-ig-grid]',
            start: 'top 96%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <>
      <section
        id="order-info"
        ref={sectionRef}
        className="relative overflow-hidden bg-blush-wash py-16 sm:py-20"
      >
        <CakeDoodles variant="blush" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
              How ordering works
            </h2>
            <p className="font-tasting mt-2 text-base text-ink-muted">
              No complicated checkout accounts—order straight from our link in
              bio.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div
              data-step-card
              className="rounded-2xl border border-sand bg-meringue p-5 transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-berry-soft text-berry">
                <Bag size={20} weight="bold" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 text-base font-bold text-ink">
                1. Build your bag
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Choose cakes or jars from the weekly menu, or customize your own
                size, flavor, and cake message.
              </p>
            </div>

            <div
              data-step-card
              className="rounded-2xl border border-sand bg-meringue p-5 transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pistachio-soft text-pistachio">
                <MessageCircle size={20} weight="bold" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 text-base font-bold text-ink">
                2. Send on WhatsApp or IG DM
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Tap WhatsApp or copy your itemized receipt in one click and drop
                it straight into our Instagram messages.
              </p>
            </div>

            <div
              data-step-card
              className="rounded-2xl border border-sand bg-meringue p-5 transition-transform duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-honey-wash text-honey">
                <ElectricVan size={20} weight="bold" aria-hidden="true" />
              </span>
              <h3 className="mt-3.5 text-base font-bold text-ink">
                3. Pickup or chilled drop-off
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Collect free from our studio or schedule local chilled delivery
                straight to your celebration table.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <div className="flex flex-wrap items-center justify-end gap-3">
              <a
                href={SHOP_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-berry underline underline-offset-4 hover:text-berry-dark"
              >
                Follow on Instagram
              </a>
            </div>

            <div
              data-ig-grid
              className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {INSTAGRAM_MOMENTS.map((post, idx) => (
                <figure
                  key={post.id}
                  data-ig-photo
                  className={`overflow-hidden rounded-2xl border-2 border-meringue bg-meringue shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:shadow-md ${
                    idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                  }`}
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-berry text-cream">
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-2.5 text-white">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cream text-berry">
                  <Cake size={16} weight="bold" aria-hidden="true" />
                </span>
                <span className="font-display text-base font-extrabold">
                  {SHOP_CONFIG.brandName}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-cream/85">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} className="text-honey-light" aria-hidden="true" />
                  {SHOP_CONFIG.pickupNeighborhood}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} className="text-honey-light" aria-hidden="true" />
                  {SHOP_CONFIG.pickupHours}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`https://wa.me/${SHOP_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2 text-xs font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
              >
                <MessageCircle size={15} weight="bold" aria-hidden="true" />
                WhatsApp Studio
              </a>
              <a
                href={SHOP_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-cream/30 px-4 py-2 text-xs font-bold text-cream transition-colors hover:bg-white/10"
              >
                {SHOP_CONFIG.instagramHandle}
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-xs text-cream/75">
            <p>
              © {CURRENT_YEAR} {SHOP_CONFIG.brandName}. All rights reserved.
            </p>
            <p>Baked fresh in small batches · Icons by Energy Icons</p>
          </div>
        </div>
      </footer>
    </>
  );
}
