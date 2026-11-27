import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Candle } from 'energy-icons/icons/candle';
import { Clock } from 'energy-icons/icons/clock';
import { Cupcake } from 'energy-icons/icons/cupcake';
import { ElectricVan } from 'energy-icons/icons/electric-van';
import { MessageCircle } from 'energy-icons/icons/message-circle';
import { Oven } from 'energy-icons/icons/oven';
import { formatPrice } from '../config/shopConfig';
import { gsap } from '../lib/gsap';
import { CakeDoodles } from './CakeDoodles';

/**
 * Lively Boutique Link-in-Bio Hero with:
 * - Orchestrated GSAP entrance
 * - Continuous gentle bobbing on collage badges & solo jar card
 * - Smooth pointer-tracking micro-parallax across the studio collage
 */
export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const mainPhotoRef = useRef<HTMLDivElement>(null);
  const jarCardRef = useRef<HTMLAnchorElement>(null);
  const movePhotoX = useRef<gsap.QuickToFunc | null>(null);
  const movePhotoY = useRef<gsap.QuickToFunc | null>(null);
  const moveJarX = useRef<gsap.QuickToFunc | null>(null);
  const moveJarY = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('[data-hero-item]', {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
        }).from(
          '[data-hero-collage]',
          {
            y: 26,
            scale: 0.96,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          },
          0.12,
        );

        // Continuous joyful ambient bob on floating collage pieces
        gsap.to('[data-bob="jar"]', {
          y: -8,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('[data-bob="badge"]', {
          y: 6,
          rotation: 1.5,
          duration: 3.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('[data-spark-spin]', {
          rotation: 360,
          duration: 10,
          repeat: -1,
          ease: 'none',
        });

        // Pointer parallax setters
        if (mainPhotoRef.current) {
          movePhotoX.current = gsap.quickTo(mainPhotoRef.current, 'x', {
            duration: 0.6,
            ease: 'power3.out',
          });
          movePhotoY.current = gsap.quickTo(mainPhotoRef.current, 'y', {
            duration: 0.6,
            ease: 'power3.out',
          });
        }
        if (jarCardRef.current) {
          moveJarX.current = gsap.quickTo(jarCardRef.current, 'x', {
            duration: 0.5,
            ease: 'power3.out',
          });
          moveJarY.current = gsap.quickTo(jarCardRef.current, 'y', {
            duration: 0.5,
            ease: 'power3.out',
          });
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef },
  );

  const handlePointerMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    movePhotoX.current?.(relX * -14);
    movePhotoY.current?.(relY * -10);
    moveJarX.current?.(relX * 18);
    moveJarY.current?.(relY * 12);
  };

  const handlePointerLeave = () => {
    movePhotoX.current?.(0);
    movePhotoY.current?.(0);
    moveJarX.current?.(0);
    moveJarY.current?.(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative overflow-hidden bg-cream pb-16 pt-8 sm:pb-22 sm:pt-12"
    >
      <CakeDoodles variant="cream" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1
              data-hero-item
              className="font-display text-[2.45rem] font-extrabold leading-[1.05] text-ink sm:text-[3.4rem]"
            >
              Handmade cakes baked fresh in our studio.
            </h1>

            <p
              data-hero-item
              className="font-tasting mt-4 max-w-md text-lg leading-[1.65] text-ink-muted"
            >
              Pick from our weekly small-batch menu or design a custom cake in
              three quick steps—then send your bag straight to WhatsApp or
              Instagram DM.
            </p>

            <div
              data-hero-item
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-berry px-6 py-3.5 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:bg-berry-dark"
              >
                <Cupcake size={17} weight="bold" aria-hidden="true" />
                Shop the menu
              </a>
              <a
                href="#custom"
                className="inline-flex items-center gap-2 rounded-full border border-berry/35 bg-meringue px-6 py-3.5 text-sm font-bold text-berry transition-transform duration-200 hover:-translate-y-0.5 hover:border-berry hover:bg-berry-soft"
              >
                <Candle size={17} weight="bold" aria-hidden="true" />
                Design a custom cake
              </a>
            </div>

            <div
              data-hero-item
              className="mt-8 grid grid-cols-1 gap-2.5 sm:grid-cols-3"
            >
              <div className="flex items-center gap-2.5 rounded-2xl bg-honey-wash px-3.5 py-3 transition-transform duration-200 hover:-translate-y-0.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-meringue text-honey">
                  <Clock size={16} weight="bold" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold leading-snug text-ink">
                  48h notice for custom cakes
                </span>
              </div>

              <div className="flex items-center gap-2.5 rounded-2xl bg-pistachio-wash px-3.5 py-3 transition-transform duration-200 hover:-translate-y-0.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-meringue text-pistachio">
                  <MessageCircle size={16} weight="bold" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold leading-snug text-ink">
                  1-tap WhatsApp & IG DM order
                </span>
              </div>

              <div className="flex items-center gap-2.5 rounded-2xl bg-blush-wash px-3.5 py-3 transition-transform duration-200 hover:-translate-y-0.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-meringue text-berry">
                  <ElectricVan size={16} weight="bold" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold leading-snug text-ink">
                  Studio pickup & chilled delivery
                </span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Floating 2-Photo Collage */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                ref={mainPhotoRef}
                data-hero-collage
                className="overflow-hidden rounded-[28px] border-4 border-meringue bg-cream-deep shadow-lg sm:ml-10"
              >
                <img
                  src="/images/hero-cassis-cake.jpg"
                  alt="Handmade two-tier vanilla bean and blackcurrant glaze celebration cake topped with figs and berries"
                  fetchPriority="high"
                  className="aspect-[4/4] w-full object-cover sm:aspect-[5/4]"
                />
              </div>

              <div
                data-hero-collage
                data-bob="badge"
                className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-meringue/95 px-3.5 py-1.5 text-xs font-bold text-berry shadow-sm backdrop-blur-xs sm:right-4 sm:top-4"
              >
                <Oven size={14} weight="bold" className="text-honey" aria-hidden="true" />
                Baked fresh in small batches
              </div>

              <a
                ref={jarCardRef}
                href="#menu"
                data-hero-collage
                data-bob="jar"
                className="group mt-4 flex items-center gap-3.5 rounded-2xl border-2 border-meringue bg-meringue p-2.5 shadow-lg sm:absolute sm:-bottom-5 sm:left-0 sm:mt-0 sm:w-64"
              >
                <img
                  src="/images/prod-solo-jar.jpg"
                  alt="Pistachio raspberry layered solo cake jar"
                  className="h-16 w-16 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="min-w-0 pr-1">
                  <span className="inline-block rounded-full bg-pistachio-soft px-2 py-0.5 text-[10px] font-bold text-pistachio">
                    Same-day pickup
                  </span>
                  <p className="mt-1 truncate text-sm font-bold text-ink group-hover:text-berry">
                    Pistachio Solo Jars
                  </p>
                  <p className="text-xs font-bold text-berry">
                    From {formatPrice(12)}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
