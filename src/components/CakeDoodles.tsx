import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { Bread } from 'energy-icons/icons/bread';
import { Cake } from 'energy-icons/icons/cake';
import { Candle } from 'energy-icons/icons/candle';
import { ChefKnife } from 'energy-icons/icons/chef-knife';
import { Coffee } from 'energy-icons/icons/coffee';
import { Cupcake } from 'energy-icons/icons/cupcake';
import { Gift } from 'energy-icons/icons/gift';
import { Heart } from 'energy-icons/icons/heart';
import { Oven } from 'energy-icons/icons/oven';
import { RollingPin } from 'energy-icons/icons/rolling-pin';
import { Sparkles } from 'energy-icons/icons/sparkles';
import { Star } from 'energy-icons/icons/star';
import { TeaCup } from 'energy-icons/icons/tea-cup';
import { Whisk } from 'energy-icons/icons/whisk';
import { gsap } from '../lib/gsap';

export type DoodleVariant = 'cream' | 'berry' | 'pistachio' | 'blush' | 'honey';

interface CakeDoodlesProps {
  variant: DoodleVariant;
}

const COLOR_MAP: Record<DoodleVariant, string> = {
  cream: 'text-berry/14',
  berry: 'text-honey-light/18',
  pistachio: 'text-pistachio/16',
  blush: 'text-berry/14',
  honey: 'text-honey/18',
};

/**
 * Floating background bakery motifs built 100% with Energy Icons (48px-master high-detail vectors)
 * animated with continuous GSAP floating/swaying + ScrollTrigger parallax depth.
 */
export function CakeDoodles({ variant }: CakeDoodlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const root = containerRef.current;
        if (!root) return;

        const floaters = root.querySelectorAll<HTMLElement>('[data-float]');
        floaters.forEach((el, idx) => {
          const dist = idx % 2 === 0 ? -12 : 12;
          const rot = idx % 3 === 0 ? 8 : -8;
          gsap.to(el, {
            y: dist,
            rotation: `+=${rot}`,
            duration: 2.8 + (idx % 4) * 0.65,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: (idx % 5) * 0.2,
          });
        });

        const spinners = root.querySelectorAll<HTMLElement>('[data-spin]');
        spinners.forEach((el, idx) => {
          gsap.to(el, {
            rotation: idx % 2 === 0 ? 360 : -360,
            duration: 20 + idx * 5,
            repeat: -1,
            ease: 'none',
          });
        });

        const upEls = root.querySelectorAll('[data-parallax="up"]');
        const downEls = root.querySelectorAll('[data-parallax="down"]');

        if (upEls.length > 0) {
          gsap.to(upEls, {
            yPercent: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        }

        if (downEls.length > 0) {
          gsap.to(downEls, {
            yPercent: 26,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${COLOR_MAP[variant]}`}
    >
      {/* Top-left: Cupcake */}
      <div data-parallax="up" className="absolute left-2 top-6 sm:left-6">
        <div data-float className="-rotate-12">
          <Cupcake size={88} />
        </div>
      </div>

      {/* Top-right: Cake */}
      <div data-parallax="down" className="absolute right-2 top-8 sm:right-6">
        <div data-float className="rotate-8">
          <Cake size={96} />
        </div>
      </div>

      {/* Upper-center-left: Spinning Sparkles */}
      <div data-parallax="up" className="absolute left-[26%] top-8 hidden lg:block">
        <div data-spin>
          <Sparkles size={44} />
        </div>
      </div>

      {/* Upper-center-right: Bread / Pastry */}
      <div data-parallax="up" className="absolute right-[24%] top-10 hidden xl:block">
        <div data-float className="rotate-12">
          <Bread size={56} />
        </div>
      </div>

      {/* Mid-left: RollingPin */}
      <div data-parallax="down" className="absolute left-2 top-[44%] hidden md:block lg:left-6">
        <div data-float className="-rotate-12">
          <RollingPin size={76} />
        </div>
      </div>

      {/* Mid-right: Candle & TeaCup */}
      <div data-parallax="up" className="absolute right-2 top-[44%] hidden md:block lg:right-6">
        <div data-float className="rotate-10">
          <TeaCup size={72} />
        </div>
      </div>

      {/* Bottom-left: Whisk */}
      <div data-parallax="down" className="absolute bottom-8 left-2 hidden sm:block lg:left-6">
        <div data-float className="rotate-12">
          <Whisk size={82} />
        </div>
      </div>

      {/* Bottom-right: Oven or Gift */}
      <div data-parallax="up" className="absolute bottom-8 right-2 hidden sm:block lg:right-6">
        <div data-float className="-rotate-8">
          {variant === 'pistachio' ? (
            <Gift size={80} />
          ) : variant === 'berry' ? (
            <Oven size={82} />
          ) : variant === 'blush' ? (
            <Heart size={76} />
          ) : (
            <Coffee size={76} />
          )}
        </div>
      </div>

      {/* Lower-center-right: Spinning Star */}
      <div data-parallax="down" className="absolute bottom-12 right-[28%] hidden lg:block">
        <div data-spin>
          <Star size={38} />
        </div>
      </div>

      {/* Lower-center-left: Candle / ChefKnife */}
      <div data-parallax="up" className="absolute bottom-12 left-[28%] hidden xl:block">
        <div data-float className="-rotate-6">
          {variant === 'cream' ? <Candle size={48} /> : <ChefKnife size={48} />}
        </div>
      </div>
    </div>
  );
}
