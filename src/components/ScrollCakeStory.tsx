import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { Award } from 'energy-icons/icons/award';
import { Candle } from 'energy-icons/icons/candle';
import { Oven } from 'energy-icons/icons/oven';
import { Snowflake } from 'energy-icons/icons/snowflake';
import { Sparkles } from 'energy-icons/icons/sparkles';
import { Whisk } from 'energy-icons/icons/whisk';
import { gsap } from '../lib/gsap';
import { CakeDoodles } from './CakeDoodles';

interface RealCakeStack {
  id: 'strawberry' | 'fig';
  label: string;
  aspectClass: string;
  layers: {
    key: string;
    src: string;
    alt: string;
    label: string;
    startY: number;
    startRotate: number;
    startScale: number;
  }[];
}

const REAL_CAKE_STACKS: RealCakeStack[] = [
  {
    id: 'strawberry',
    label: 'Strawberry Cloud',
    aspectClass: 'aspect-[740/540]',
    layers: [
      {
        key: 'plate',
        src: '/images/stack/strawberry-1-plate.webp',
        alt: 'White stoneware cake plate',
        label: 'Stoneware plate',
        startY: 16,
        startRotate: 0,
        startScale: 0.96,
      },
      {
        key: 'base-sponge',
        src: '/images/stack/strawberry-2-bottom-sponge.webp',
        alt: 'Bottom golden genoise sponge layer',
        label: 'Warm-whisked genoise',
        startY: -14,
        startRotate: -1.4,
        startScale: 0.98,
      },
      {
        key: 'middle-cream',
        src: '/images/stack/strawberry-3-berry-cream.webp',
        alt: 'Fresh halved strawberries folded into Madagascar vanilla chantilly',
        label: 'Fresh strawberries & chantilly',
        startY: -48,
        startRotate: 1.8,
        startScale: 0.98,
      },
      {
        key: 'top-sponge',
        src: '/images/stack/strawberry-4-top-sponge.webp',
        alt: 'Upper golden genoise sponge and cream coat',
        label: 'Second sponge tier',
        startY: -84,
        startRotate: -1.5,
        startScale: 0.98,
      },
      {
        key: 'crown',
        src: '/images/stack/strawberry-5-crown.webp',
        alt: 'Piped vanilla cream swirls, fresh strawberries, and mint leaf crown',
        label: 'Piped swirls & mint crown',
        startY: -122,
        startRotate: 2.2,
        startScale: 0.94,
      },
    ],
  },
  {
    id: 'fig',
    label: 'Burnt Honey & Fig',
    aspectClass: 'aspect-[810/710]',
    layers: [
      {
        key: 'plate',
        src: '/images/stack/fig-1-plate.webp',
        alt: 'Ceramic cake plate',
        label: 'Ceramic platter',
        startY: 16,
        startRotate: 0,
        startScale: 0.96,
      },
      {
        key: 'base-sponge',
        src: '/images/stack/fig-2-bottom-sponge.webp',
        alt: 'Bottom brown-butter almond sponge layer',
        label: 'Brown-butter almond crumb',
        startY: -14,
        startRotate: -1.5,
        startScale: 0.98,
      },
      {
        key: 'middle-cream',
        src: '/images/stack/fig-3-mascarpone.webp',
        alt: 'Spiced sponge layered with mascarpone whip and amber honey drip',
        label: 'Mascarpone & wildflower honey',
        startY: -46,
        startRotate: 1.7,
        startScale: 0.98,
      },
      {
        key: 'top-sponge',
        src: '/images/stack/fig-4-top-sponge.webp',
        alt: 'Top almond sponge and semi-naked mascarpone frosting',
        label: 'Semi-naked cream finish',
        startY: -82,
        startRotate: -1.4,
        startScale: 0.98,
      },
      {
        key: 'crown',
        src: '/images/stack/fig-5-crown.webp',
        alt: 'Quartered fresh black mission figs, honeycomb, and chamomile blossoms',
        label: 'Black figs & chamomile crown',
        startY: -118,
        startRotate: 2,
        startScale: 0.94,
      },
    ],
  },
];

/**
 * Real-Photography GSAP ScrollTrigger Cake Stacking Animation:
 * Five real transparent studio-photographed cake layers glide together seamlessly
 * as you scroll—or replay interactively on demand when switching real cakes.
 */
export function ScrollCakeStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeCakeId, setActiveCakeId] = useState<'strawberry' | 'fig'>('strawberry');
  const [replayTick, setReplayTick] = useState(0);

  const cake =
    REAL_CAKE_STACKS.find((item) => item.id === activeCakeId) ??
    REAL_CAKE_STACKS[0];

  // Scroll-scrubbed real layer stacking
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const layerEls =
          stageRef.current?.querySelectorAll<HTMLImageElement>('[data-real-layer]');
        if (!layerEls || layerEls.length === 0) return;

        // If user clicked a cake tab or "Replay stack", play an immediate joyful drop animation!
        if (replayTick > 0) {
          const clickTl = gsap.timeline();
          cake.layers.forEach((meta, idx) => {
            const el = layerEls[idx];
            if (!el) return;
            clickTl.fromTo(
              el,
              {
                y: meta.startY,
                rotation: meta.startRotate,
                scale: meta.startScale,
                filter: 'drop-shadow(0 22px 18px rgba(32, 8, 16, 0.34))',
              },
              {
                y: 0,
                rotation: 0,
                scale: 1,
                filter:
                  idx === 0
                    ? 'drop-shadow(0 16px 24px rgba(32, 8, 16, 0.22))'
                    : 'drop-shadow(0 0px 0px rgba(32, 8, 16, 0))',
                duration: 0.72,
                ease: idx === 4 ? 'back.out(1.35)' : 'power3.out',
              },
              idx * 0.12,
            );
          });
          return;
        }

        // Default scroll-scrubbed assembly from exploded layers -> seamless finished real cake
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            end: 'center 42%',
            scrub: 0.7,
          },
        });

        cake.layers.forEach((meta, idx) => {
          const el = layerEls[idx];
          if (!el) return;
          gsap.set(el, {
            y: meta.startY,
            rotation: meta.startRotate,
            scale: meta.startScale,
            filter: 'drop-shadow(0 20px 18px rgba(32, 8, 16, 0.3))',
          });

          scrollTl.to(
            el,
            {
              y: 0,
              rotation: 0,
              scale: 1,
              filter:
                idx === 0
                  ? 'drop-shadow(0 16px 24px rgba(32, 8, 16, 0.22))'
                  : 'drop-shadow(0 0px 0px rgba(32, 8, 16, 0))',
              duration: 1,
              ease: 'power2.out',
            },
            idx * 0.18,
          );
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [activeCakeId, replayTick] },
  );

  // Continuous ambient rotating seal + craft card reveal
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.to('[data-seal-ring]', {
          rotation: 360,
          transformOrigin: '50% 50%',
          duration: 16,
          repeat: -1,
          ease: 'none',
        });

        gsap.from('[data-craft-card]', {
          y: 22,
          opacity: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 74%',
            once: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const handleSwitchCake = (id: 'strawberry' | 'fig') => {
    setActiveCakeId(id);
    setReplayTick((prev) => prev + 1);
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-berry-deep py-16 text-cream sm:py-22"
    >
      <CakeDoodles variant="berry" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Real Studio-Photographed 5-Layer Stacking Stage */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-honey-light/25 bg-cream p-5 shadow-2xl sm:p-7">
              {/* Top stage controls: Switch real cakes or replay drop animation */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2">
                <div
                  role="tablist"
                  aria-label="Choose real cake to stack"
                  className="inline-flex rounded-full bg-cream-deep/80 p-1"
                >
                  {REAL_CAKE_STACKS.map((option) => {
                    const active = option.id === activeCakeId;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleSwitchCake(option.id)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                          active
                            ? 'bg-berry text-white shadow-2xs'
                            : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setReplayTick((prev) => prev + 1)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-sand bg-meringue px-3 py-1 text-xs font-bold text-berry transition-colors hover:bg-berry-soft"
                >
                  <Sparkles size={13} weight="bold" aria-hidden="true" />
                  Replay stack
                </button>
              </div>

              {/* Luminous daylight studio backdrop with 5 stacked real photographic layers */}
              <div
                ref={stageRef}
                className="relative mt-4 flex min-h-[340px] items-center justify-center pt-10 pb-2 sm:min-h-[400px]"
              >
                {/* Soft radial studio floor glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 bottom-3 h-10 rounded-full bg-ink/10 blur-xl"
                />

                {/* Spinning Energy Icons studio freshness seal in corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-3 z-20 flex h-17 w-17 items-center justify-center rounded-full bg-berry shadow-md"
                >
                  <span
                    data-seal-ring
                    className="absolute inset-1 rounded-full border-2 border-dashed border-honey-light"
                  />
                  <div className="relative flex flex-col items-center leading-none text-cream">
                    <Award size={15} weight="bold" className="text-honey-light" />
                    <span className="mt-0.5 text-[9px] font-extrabold tracking-wider">
                      FRESH
                    </span>
                  </div>
                </div>

                {/* Stacked transparent WebP real-cake layers sharing one exact coordinate box */}
                <div
                  key={cake.id}
                  className={`relative w-full max-w-[420px] ${cake.aspectClass}`}
                >
                  {cake.layers.map((layer, idx) => (
                    <img
                      key={layer.key}
                      data-real-layer
                      src={layer.src}
                      alt={layer.alt}
                      className="pointer-events-none absolute inset-0 h-full w-full object-contain will-change-transform"
                      style={{ zIndex: idx + 1 }}
                    />
                  ))}
                </div>
              </div>

              {/* Layer legend strip beneath the real cake */}
              <div className="mt-2 flex flex-wrap justify-center gap-1.5 border-t border-sand/70 pt-3">
                {cake.layers.slice(1).map((layer, index) => (
                  <span
                    key={layer.key}
                    className="inline-flex items-center gap-1 rounded-full bg-meringue px-2.5 py-1 text-[11px] font-semibold text-ink-muted"
                  >
                    <span className="font-extrabold text-berry">
                      {index + 1}.
                    </span>
                    {layer.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Crisp Craft Narrative */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
              Every layer built to order—never frozen.
            </h2>

            <p className="font-tasting mt-3 text-base leading-[1.68] text-cream/85 sm:text-lg">
              We bake soft sponges fresh every morning, tuck peak-season
              strawberries and fresh black figs between lightly sweetened cream,
              and chill every cake so each slice holds clean layers.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div
                data-craft-card
                className="rounded-2xl border border-white/12 bg-white/6 p-3.5 transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-honey-light text-berry-deep">
                  <Oven size={17} weight="bold" aria-hidden="true" />
                </span>
                <p className="mt-2.5 text-sm font-bold text-white">
                  Morning bake
                </p>
                <p className="mt-0.5 text-xs text-cream/75">
                  Soft cultured-butter sponges
                </p>
              </div>

              <div
                data-craft-card
                className="rounded-2xl border border-white/12 bg-white/6 p-3.5 transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pistachio-soft text-pistachio">
                  <Whisk size={17} weight="bold" aria-hidden="true" />
                </span>
                <p className="mt-2.5 text-sm font-bold text-white">
                  Real fruit & cream
                </p>
                <p className="mt-0.5 text-xs text-cream/75">
                  Zero artificial syrups
                </p>
              </div>

              <div
                data-craft-card
                className="rounded-2xl border border-white/12 bg-white/6 p-3.5 transition-transform duration-200 hover:-translate-y-1"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-berry-soft text-berry">
                  <Snowflake size={17} weight="bold" aria-hidden="true" />
                </span>
                <p className="mt-2.5 text-sm font-bold text-white">
                  Chilled boxed
                </p>
                <p className="mt-0.5 text-xs text-cream/75">
                  Crisp edges for transport
                </p>
              </div>
            </div>

            <div className="mt-7">
              <a
                href="#custom"
                className="inline-flex items-center gap-2 rounded-full bg-honey-light px-6 py-3 text-sm font-bold text-berry-deep transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                <Candle size={16} weight="bold" aria-hidden="true" />
                Design your own cake below
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
