import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Cake } from 'energy-icons/icons/cake';
import { Candle } from 'energy-icons/icons/candle';
import { Cupcake } from 'energy-icons/icons/cupcake';
import { ElectricVan } from 'energy-icons/icons/electric-van';
import { Gift } from 'energy-icons/icons/gift';
import { Heart } from 'energy-icons/icons/heart';
import { Oven } from 'energy-icons/icons/oven';
import { Sparkles } from 'energy-icons/icons/sparkles';
import { gsap } from '../lib/gsap';

interface BakeryMarqueeProps {
  direction?: 'left' | 'right';
  theme?: 'berry' | 'honey';
}

const ITEMS = [
  { text: 'Baked fresh every morning', Icon: Oven },
  { text: '48h custom celebration cakes', Icon: Candle },
  { text: 'Same-day pistachio solo jars', Icon: Cupcake },
  { text: '1-tap WhatsApp & IG DM orders', Icon: Heart },
  { text: 'Belgian chocolate gift boxes', Icon: Gift },
  { text: 'Local chilled delivery', Icon: ElectricVan },
  { text: 'Real fruit compotes & cream', Icon: Sparkles },
  { text: 'Small-batch studio cakes', Icon: Cake },
];

/** Continuous GSAP-animated bakery ticker ribbon that slows/pauses smoothly on hover */
export function BakeryMarquee({
  direction = 'left',
  theme = 'berry',
}: BakeryMarqueeProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const track = wrapRef.current?.querySelector('[data-marquee-track]');
        if (!track) return;

        if (direction === 'left') {
          tweenRef.current = gsap.fromTo(
            track,
            { xPercent: 0 },
            {
              xPercent: -50,
              duration: 28,
              ease: 'none',
              repeat: -1,
            },
          );
        } else {
          tweenRef.current = gsap.fromTo(
            track,
            { xPercent: -50 },
            {
              xPercent: 0,
              duration: 32,
              ease: 'none',
              repeat: -1,
            },
          );
        }
      });

      return () => {
        tweenRef.current = null;
        mm.revert();
      };
    },
    { scope: wrapRef, dependencies: [direction] },
  );

  const isBerry = theme === 'berry';

  return (
    <div
      ref={wrapRef}
      onMouseEnter={() => tweenRef.current?.timeScale(0.25)}
      onMouseLeave={() => tweenRef.current?.timeScale(1)}
      className={`overflow-hidden border-y py-3 select-none ${
        isBerry
          ? 'border-berry-dark bg-berry text-cream'
          : 'border-sand bg-honey-wash text-ink'
      }`}
    >
      <div data-marquee-track className="flex w-max items-center">
        {(['a', 'b'] as const).map((groupKey) => (
          <div
            key={groupKey}
            aria-hidden={groupKey === 'b'}
            className="flex shrink-0 items-center gap-7 pr-7"
          >
            {ITEMS.map((item) => {
              const Icon = item.Icon;
              return (
                <span
                  key={`${groupKey}-${item.text}`}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap text-xs font-bold tracking-wide sm:text-sm"
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full ${
                      isBerry
                        ? 'bg-white/15 text-honey-light'
                        : 'bg-berry-soft text-berry'
                    }`}
                  >
                    <Icon size={13} weight="bold" aria-hidden="true" />
                  </span>
                  <span>{item.text}</span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
