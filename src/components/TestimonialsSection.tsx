import { useMemo, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'energy-icons/icons/arrow-right';
import { BadgeCheck } from 'energy-icons/icons/badge-check';
import { Cake } from 'energy-icons/icons/cake';
import { Camera } from 'energy-icons/icons/camera';
import { Crown } from 'energy-icons/icons/crown';
import { Gift } from 'energy-icons/icons/gift';
import { Heart } from 'energy-icons/icons/heart';
import { MessageCircle } from 'energy-icons/icons/message-circle';
import { Quote } from 'energy-icons/icons/quote';
import { Sparkles } from 'energy-icons/icons/sparkles';
import { Star } from 'energy-icons/icons/star';
import { SHOP_CONFIG } from '../config/shopConfig';
import { MENU_ITEMS, REVIEW_SUMMARY, TESTIMONIALS } from '../data/cakes';
import { gsap } from '../lib/gsap';
import type { MenuItem, TestimonialOccasion } from '../types/store';
import { CakeDoodles } from './CakeDoodles';

interface TestimonialsSectionProps {
  onSelectItem: (item: MenuItem) => void;
}

const OCCASION_FILTERS: {
  id: TestimonialOccasion;
  label: string;
  Icon: typeof Heart;
}[] = [
  { id: 'all', label: 'All love', Icon: Heart },
  { id: 'birthdays', label: 'Birthdays', Icon: Cake },
  { id: 'two-tier', label: 'Two-Tier Events', Icon: Crown },
  { id: 'gifting', label: 'Jars & Gifts', Icon: Gift },
];

const FIVE_STARS = [1, 2, 3, 4, 5] as const;

export function TestimonialsSection({
  onSelectItem,
}: TestimonialsSectionProps) {
  const [activeOccasion, setActiveOccasion] =
    useState<TestimonialOccasion>('all');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const hasFilteredRef = useRef(false);

  const visibleReviews = useMemo(() => {
    if (activeOccasion === 'all') return TESTIMONIALS;
    return TESTIMONIALS.filter((review) => review.occasion === activeOccasion);
  }, [activeOccasion]);

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = gridRef.current?.querySelectorAll('[data-review-card]');
        if (!cards || cards.length === 0) return;

        if (hasFilteredRef.current) {
          gsap.fromTo(
            cards,
            { y: 18, opacity: 0, scale: 0.98 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.42,
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
          );
        } else {
          gsap.from(cards, {
            y: 26,
            opacity: 0,
            duration: 0.52,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 86%',
              once: true,
            },
          });
        }
      });
      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [activeOccasion] },
  );

  const handleSelectOccasion = (occasion: TestimonialOccasion) => {
    hasFilteredRef.current = true;
    setActiveOccasion(occasion);
  };

  const handleToggleLike = (reviewId: string, buttonEl: HTMLButtonElement) => {
    setLikedIds((prev) => ({ ...prev, [reviewId]: !prev[reviewId] }));
    gsap.fromTo(
      buttonEl,
      { scale: 0.82 },
      { scale: 1, duration: 0.45, ease: 'elastic.out(1.3, 0.4)' },
    );
  };

  const handleOpenOrderedCake = (itemId: string) => {
    const found = MENU_ITEMS.find((item) => item.id === itemId);
    if (found) onSelectItem(found);
  };

  const reviewWhatsappHref = `https://wa.me/${SHOP_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${SHOP_CONFIG.brandName}! Sharing a quick review from our celebration cake order:`,
  )}`;

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative scroll-mt-16 overflow-hidden border-b border-sand/80 bg-honey-wash py-16 sm:py-22"
    >
      <CakeDoodles variant="honey" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Trust Summary */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Loved at birthdays, bridal tables &amp; Sunday coffee
            </h2>
            <p className="font-tasting mt-2 text-base text-ink-muted">
              Verified reviews shared over Instagram DMs and WhatsApp—tap any
              cake tag inside a review to inspect its sizes or add it to your
              bag.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-sand bg-meringue px-5 py-4 shadow-xs">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-extrabold leading-none text-ink">
                  {REVIEW_SUMMARY.averageRating}
                </span>
                <span
                  aria-label="Rated 4.9 out of 5 stars"
                  className="inline-flex items-center gap-0.5 text-honey"
                >
                  {FIVE_STARS.map((star) => (
                    <Star
                      key={star}
                      size={14}
                      weight="bold"
                      aria-hidden="true"
                    />
                  ))}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-ink-muted">
                {REVIEW_SUMMARY.totalReviews} Instagram &amp; WhatsApp reviews
              </p>
            </div>

            <div className="h-9 w-px bg-sand/80 hidden sm:block" />

            <div className="inline-flex items-center gap-1.5 rounded-full bg-pistachio-soft px-3 py-1.5 text-xs font-bold text-pistachio">
              <BadgeCheck size={15} weight="bold" aria-hidden="true" />
              {REVIEW_SUMMARY.repeatRate} repeat customers
            </div>
          </div>
        </div>

        {/* Occasion Filter Pills */}
        <fieldset className="mt-7 border-0 p-0">
          <legend className="sr-only">
            Filter customer reviews by occasion
          </legend>
          <div className="flex flex-wrap items-center gap-2">
            {OCCASION_FILTERS.map((filter) => {
              const active = activeOccasion === filter.id;
              const Icon = filter.Icon;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectOccasion(filter.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                    active
                      ? 'bg-berry text-white shadow-xs'
                      : 'border border-sand bg-meringue text-ink-muted hover:border-berry/40 hover:text-ink'
                  }`}
                >
                  <Icon
                    size={14}
                    weight="bold"
                    className={active ? 'text-honey-light' : 'text-honey'}
                    aria-hidden="true"
                  />
                  {filter.label}
                </button>
              );
            })}
          </div>
        </fieldset>

        {/* Reviews Grid */}
        <div
          ref={gridRef}
          className={`mt-7 grid gap-5 ${
            visibleReviews.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleReviews.map((review) => {
            const isLiked = Boolean(likedIds[review.id]);
            const likeCount = review.initialLikes + (isLiked ? 1 : 0);

            return (
              <article
                key={review.id}
                data-review-card
                className="flex flex-col justify-between rounded-3xl border border-sand bg-meringue p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                <div>
                  {/* Stars + Verified Source */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      aria-label={`${review.rating} out of 5 stars`}
                      className="inline-flex items-center gap-0.5 text-honey"
                    >
                      {FIVE_STARS.map((star) => (
                        <Star
                          key={star}
                          size={14}
                          weight="bold"
                          aria-hidden="true"
                        />
                      ))}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold text-ink-muted">
                      {review.source === 'WhatsApp' ? (
                        <MessageCircle
                          size={12}
                          weight="bold"
                          className="text-whatsapp"
                          aria-hidden="true"
                        />
                      ) : (
                        <BadgeCheck
                          size={12}
                          weight="bold"
                          className="text-berry"
                          aria-hidden="true"
                        />
                      )}
                      {review.occasionLabel}
                    </span>
                  </div>

                  {/* Quote */}
                  <div className="mt-4">
                    <Quote
                      size={18}
                      weight="bold"
                      className="text-honey/55"
                      aria-hidden="true"
                    />
                    <blockquote className="font-tasting mt-1.5 text-[15.5px] leading-[1.65] text-ink">
                      “{review.quote}”
                    </blockquote>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {/* Clickable Real Cake Ordered Chip */}
                  <button
                    type="button"
                    onClick={() => handleOpenOrderedCake(review.orderedItemId)}
                    aria-label={`View ${review.orderedLabel} (${review.orderedSizeLabel})`}
                    className="group flex w-full cursor-pointer items-center gap-3 rounded-2xl border border-sand/75 bg-cream/65 p-2 text-left transition-colors hover:border-berry/40 hover:bg-berry-soft/45"
                  >
                    <img
                      src={review.orderedImage}
                      alt={review.orderedImageAlt}
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-ink-muted">
                        Ordered · {review.orderedSizeLabel}
                      </span>
                      <span className="block truncate text-xs font-bold text-ink group-hover:text-berry">
                        {review.orderedLabel}
                      </span>
                    </div>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      className="mr-1 shrink-0 text-berry transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {/* Author + Bouncy Heart */}
                  <div className="flex items-center justify-between gap-2 border-t border-sand/65 pt-3.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        style={{
                          backgroundColor: review.avatarBg,
                          color: review.avatarText,
                        }}
                        className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                      >
                        {review.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-ink">
                          {review.authorName}
                        </p>
                        <p className="truncate text-[11px] font-medium text-ink-muted">
                          {review.authorHandle} · {review.dateLabel}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-pressed={isLiked}
                      aria-label={
                        isLiked
                          ? `Remove heart from ${review.authorName}'s review`
                          : `Heart ${review.authorName}'s review`
                      }
                      onClick={(e) => handleToggleLike(review.id, e.currentTarget)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-bold transition-colors ${
                        isLiked
                          ? 'border-berry/30 bg-berry-soft text-berry'
                          : 'border-sand bg-cream/60 text-ink-muted hover:border-berry/35 hover:text-berry'
                      }`}
                    >
                      <Heart
                        size={13}
                        weight={isLiked ? 'bold' : 'regular'}
                        aria-hidden="true"
                      />
                      <span>{likeCount}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Share Review Banner */}
        <div className="mt-9 flex flex-col justify-between gap-4 rounded-2xl border border-sand bg-meringue/95 p-5 shadow-xs sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-start gap-3.5 sm:items-center">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-berry-soft text-berry">
              <Camera size={20} weight="bold" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">
                Celebrated with {SHOP_CONFIG.brandName} recently?
              </p>
              <p className="text-xs text-ink-muted">
                Tag {SHOP_CONFIG.instagramHandle} in your cake-cutting stories or
                send your review straight to our WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={reviewWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-4 py-2 text-xs font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
            >
              <MessageCircle size={14} weight="bold" aria-hidden="true" />
              Leave a review
            </a>
            <a
              href={SHOP_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-cream px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-berry/50 hover:text-berry"
            >
              <Sparkles
                size={14}
                weight="bold"
                className="text-honey"
                aria-hidden="true"
              />
              Tag {SHOP_CONFIG.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
