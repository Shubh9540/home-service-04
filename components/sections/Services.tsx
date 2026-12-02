'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { GiCctvCamera } from 'react-icons/gi';
import { HomeServiceItem, HomeServiceServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: HomeServiceServicesData;
}

function ServiceCard({ item }: { item: HomeServiceItem }) {
  return (
    <div className="group relative w-full aspect-[3/4] overflow-hidden bg-[var(--color-bg-soft)] shadow-md">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        unoptimized
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
      />

      {/* Subtle Bottom Scrim for Crisp White Text Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <h3 className="text-xl sm:text-[22px] font-bold leading-snug text-white drop-shadow-sm">
          <span className="block">{item.titleLine1}</span>
          <span className="block">{item.titleLine2}</span>
        </h3>
      </div>
    </div>
  );
}

export function Services({ data }: ServicesProps) {
  const isSlider = data.items.length > 4;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isSlider,
    align: 'start',
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setSnapCount(emblaApi.scrollSnapList().length);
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

  return (
    <section
      id="services"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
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

        {/* Static 4-Column Grid when items <= 4; Embla Slider when items > 4 */}
        {!isSlider ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {data.items.map((item, idx) => (
              <ServiceCard key={`${item.id}-${idx}`} item={item} />
            ))}
          </div>
        ) : (
          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-5">
                {data.items.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="pl-5 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_25%]"
                  >
                    <ServiceCard item={item} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                aria-label={data.prevLabel}
                onClick={() => emblaApi?.scrollPrev()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors shadow-sm"
              >
                <FiChevronLeft size={20} />
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: snapCount }).map((_, idx) => (
                  <button
                    key={`srv-dot-${idx}`}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => emblaApi?.scrollTo(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      selectedIndex === idx
                        ? 'w-6 bg-[var(--color-accent)]'
                        : 'w-2.5 bg-[var(--color-border)]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                aria-label={data.nextLabel}
                onClick={() => emblaApi?.scrollNext()}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors shadow-sm"
              >
                <FiChevronRight size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
