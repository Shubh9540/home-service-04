'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FiShield } from 'react-icons/fi';
import { GiCctvCamera } from 'react-icons/gi';
import { HomeServiceAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: HomeServiceAboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const target = Math.max(0, data.experienceCount);

    const startCounter = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      const duration = 1100;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCounter();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [data.experienceCount]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      {/* Subtle Corner Dot Patterns */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 w-36 h-24 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(var(--color-border) 2px, transparent 2px)',
          backgroundSize: '14px 14px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 w-36 h-24 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(var(--color-border) 2px, transparent 2px)',
          backgroundSize: '14px 14px',
        }}
      />

      {/* SVG ClipPath for Cloud-Shaped Main Photo */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="about-cloud-clip" clipPathUnits="objectBoundingBox">
            <circle cx="0.28" cy="0.54" r="0.27" />
            <circle cx="0.48" cy="0.33" r="0.28" />
            <circle cx="0.71" cy="0.44" r="0.28" />
            <circle cx="0.53" cy="0.62" r="0.27" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Cloud-Masked Photo + Overlapping Camera Cutout + Working Counter Hexagon */}
          <div className="lg:col-span-6 relative pb-10 sm:pb-12 max-w-[520px] w-full mx-auto">
            {/* Cloud-Shaped Main Photo (1:1 aspect-square so circles never stretch) */}
            <div
              className="relative w-full aspect-square overflow-hidden bg-[var(--color-bg-soft)]"
              style={{ clipPath: 'url(#about-cloud-clip)' }}
            >
              <Image
                src={data.mainImage}
                alt={data.mainImageAlt}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover object-center"
              />
            </div>

            {/* Bottom-Left Overlapping Circular CCTV Camera Showcase */}
            <div className="absolute left-2 sm:left-4 bottom-2 w-[150px] sm:w-[185px] h-[150px] sm:h-[185px] rounded-full overflow-hidden bg-white p-1.5 shadow-xl border-2 border-white z-10">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[var(--color-bg-soft)]">
                <Image
                  src={data.cameraImage}
                  alt={data.cameraImageAlt}
                  fill
                  unoptimized
                  sizes="200px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Bottom-Right Overlapping Hexagon Experience Counter Badge */}
            <div className="absolute right-2 sm:right-6 bottom-0 z-20 w-[160px] sm:w-[185px] h-[175px] sm:h-[200px] flex items-center justify-center drop-shadow-xl">
              <svg
                viewBox="0 0 180 200"
                className="absolute inset-0 w-full h-full"
                aria-hidden="true"
              >
                <polygon
                  points="90,4 174,52 174,148 90,196 6,148 6,52"
                  fill="#ffffff"
                />
                <polygon
                  points="90,10 168,55 168,145 90,190 12,145 12,55"
                  fill="var(--color-primary)"
                  stroke="var(--color-accent)"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="relative z-10 flex flex-col items-center text-center px-4">
                <GiCctvCamera
                  size={34}
                  className="text-white mb-1.5"
                  aria-hidden="true"
                />
                <span className="text-xl sm:text-2xl font-extrabold text-[var(--color-accent)] leading-tight">
                  {count}
                  {data.experienceSuffix}
                </span>
                <span className="mt-1 text-xs sm:text-[13px] font-medium text-white/95 leading-snug">
                  {data.experienceLabelLine1}
                </span>
                <span className="text-xs sm:text-[13px] font-medium text-white/95 leading-snug">
                  {data.experienceLabelLine2}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-2 w-8 h-[2px] rounded-full bg-white/80"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, Description, Feature & Clean Preview Photo */}
          <div className="lg:col-span-6 min-w-0 flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span
                aria-hidden="true"
                className="w-7 h-2.5 rounded-full bg-[var(--color-accent)] shrink-0"
              />
              <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.18em] text-[var(--color-heading)]">
                {data.eyebrow}
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.16] tracking-tight text-[var(--color-heading)] mb-5">
              <span>
                {data.titlePrefix}{' '}
                <span className="text-[var(--color-accent)]">
                  {data.titleAccent}
                </span>
              </span>
              <span className="block">{data.titleLine2}</span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed mb-8 lg:mb-10">
              {data.description}
            </p>

            {/* Bottom Row: Trusted Security Partner + Clean Dome Camera Photo (No Play Button) */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-6 flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--color-accent)] text-[var(--color-accent)] shrink-0">
                    <FiShield size={20} />
                  </span>
                  <h3 className="text-base sm:text-[17px] font-bold text-[var(--color-heading)] leading-snug">
                    {data.featureTitle}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed">
                  {data.featureDescription}
                </p>
              </div>

              <div className="hidden sm:flex sm:col-span-1 justify-center">
                <span
                  aria-hidden="true"
                  className="w-[2px] h-24 bg-[var(--color-accent)] rounded-full"
                />
              </div>

              <div className="sm:col-span-5">
                <div className="relative w-full h-[125px] sm:h-[135px] rounded-xl overflow-hidden shadow-md bg-[var(--color-bg-soft)]">
                  <Image
                    src={data.previewImage}
                    alt={data.previewImageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 240px"
                    className="object-cover object-center"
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
