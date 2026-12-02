'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaQuoteLeft, FaQuoteRight, FaStar } from 'react-icons/fa6';
import { GiCctvCamera } from 'react-icons/gi';
import {
  HomeServiceTestimonialsData,
  TestimonialItem,
} from '@/types/templates.types';

interface TestimonialsProps {
  data: HomeServiceTestimonialsData;
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="pt-12 h-full">
      <article className="relative flex h-full flex-col justify-between rounded-2xl bg-[var(--color-card)] shadow-[0_8px_28px_var(--color-shadow)] border border-[var(--color-border)]/70 px-6 pb-8 pt-14 text-center">
        {/* Overlapping Top Circular Avatar with Golden Ring */}
        <div className="absolute -top-11 left-1/2 -translate-x-1/2 w-[88px] h-[88px] rounded-full border-[3px] border-[var(--color-accent)] bg-white p-0.5 shadow-md overflow-hidden">
          <div className="relative w-full h-full rounded-full overflow-hidden bg-[var(--color-bg-soft)]">
            <Image
              src={item.avatar}
              alt={item.avatarAlt}
              fill
              unoptimized
              sizes="96px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div>
          {/* 5 Golden Stars */}
          <div
            className="flex items-center justify-center gap-1 text-[var(--color-accent)] mb-4"
            aria-label={`${item.rating} out of 5 stars`}
          >
            {Array.from({ length: item.rating }).map((_, sIdx) => (
              <FaStar key={`${item.id}-star-${sIdx}`} size={16} />
            ))}
          </div>

          {/* Quote with Opening & Closing Quote Marks */}
          <div className="relative px-3">
            <FaQuoteLeft
              size={18}
              className="absolute -top-1 -left-1 text-[var(--color-border)]"
              aria-hidden="true"
            />
            <p className="text-sm text-[var(--color-text)] leading-relaxed">
              {item.quote}
            </p>
            <FaQuoteRight
              size={18}
              className="ml-auto mt-1 text-[var(--color-border)]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Author Name & Role */}
        <div className="mt-4 pt-2">
          <h3 className="text-base font-bold text-[var(--color-heading)]">
            {item.name}
          </h3>
          <p className="text-xs sm:text-[13px] text-[var(--color-text-muted)] mt-0.5">
            {item.role}
          </p>
        </div>

        {/* Curved Golden-Yellow Bottom Accent Wave */}
        <svg
          viewBox="0 0 320 18"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-4 rounded-b-2xl"
          aria-hidden="true"
        >
          <path
            d="M0 4 Q160 18 320 4 L320 18 L0 18 Z"
            fill="var(--color-accent)"
          />
        </svg>
      </article>
    </div>
  );
}

export function Testimonials({ data }: TestimonialsProps) {
  const isSlider = data.items.length > 3;
  const sliderItems =
    isSlider && data.items.length < 6
      ? [...data.items, ...data.items]
      : data.items;
  const [isPaused, setIsPaused] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isSlider,
    align: 'start',
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  useEffect(() => {
    if (!emblaApi || !isSlider || isPaused) return;
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 4500);
    return () => window.clearInterval(timer);
  }, [emblaApi, isSlider, isPaused]);

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <div className="flex items-center justify-center gap-4 mb-2.5">
            <span
              aria-hidden="true"
              className="w-16 sm:w-20 h-[2px] bg-[var(--color-accent)] rounded-full"
            />
            <GiCctvCamera
              size={30}
              className="text-[var(--color-heading)] shrink-0"
              aria-hidden="true"
            />
            <span
              aria-hidden="true"
              className="w-16 sm:w-20 h-[2px] bg-[var(--color-accent)] rounded-full"
            />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight text-[var(--color-heading)]">
            {data.titlePrefix}{' '}
            <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
          </h2>

          <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* Static Grid when <= 3 items, Embla Slider when > 3 items */}
        {!isSlider ? (
          <div
            className={`grid gap-6 ${
              data.items.length === 1
                ? 'grid-cols-1 max-w-md mx-auto'
                : data.items.length === 2
                  ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                  : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {data.items.map((item, idx) => (
              <TestimonialCard key={`${item.id}-${idx}`} item={item} />
            ))}
          </div>
        ) : (
          <div
            className="relative sm:px-14"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Left Arrow */}
            <button
              type="button"
              aria-label={data.prevLabel}
              onClick={() => emblaApi?.scrollPrev()}
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-card)] border-2 border-[var(--color-accent)] text-[var(--color-heading)] hover:bg-[var(--color-accent)] hover:text-[var(--color-primary-dark)] shadow-sm transition-colors absolute left-0 top-1/2 -translate-y-1/2 z-20"
            >
              <FiChevronLeft size={20} />
            </button>

            {/* Right Arrow */}
            <button
              type="button"
              aria-label={data.nextLabel}
              onClick={() => emblaApi?.scrollNext()}
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-card)] border-2 border-[var(--color-accent)] text-[var(--color-heading)] hover:bg-[var(--color-accent)] hover:text-[var(--color-primary-dark)] shadow-sm transition-colors absolute right-0 top-1/2 -translate-y-1/2 z-20"
            >
              <FiChevronRight size={20} />
            </button>

            {/* Embla Viewport */}
            <div ref={emblaRef} className="overflow-hidden px-1 pb-3">
              <div className="flex -ml-6">
                {sliderItems.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.3333%] pl-6"
                  >
                    <TestimonialCard item={item} />
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Arrows + Pagination Dots */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label={data.prevLabel}
                onClick={() => emblaApi?.scrollPrev()}
                className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-card)] border-2 border-[var(--color-accent)] text-[var(--color-heading)] shadow-sm"
              >
                <FiChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {data.items.map((item, idx) => {
                  const activeDot = selectedIndex % data.items.length === idx;
                  return (
                    <button
                      key={`${item.id}-dot-${idx}`}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => emblaApi?.scrollTo(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        activeDot
                          ? 'w-2.5 bg-[var(--color-accent)]'
                          : 'w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                aria-label={data.nextLabel}
                onClick={() => emblaApi?.scrollNext()}
                className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-card)] border-2 border-[var(--color-accent)] text-[var(--color-heading)] shadow-sm"
              >
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
