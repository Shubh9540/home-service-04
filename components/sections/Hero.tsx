'use client';

import Image from 'next/image';
import { HomeServiceHeroData } from '@/types/templates.types';

interface HeroProps {
  data: HomeServiceHeroData;
}

export function Hero({ data }: HeroProps) {
  const marqueeBrands = [...data.brands, ...data.brands];

  return (
    <section id="hero" className="relative w-full overflow-hidden hero-surface">
      {/* Overlapping Dark Navy Band Behind Lower Section + Brand Strip */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 top-[56%] sm:top-[60%] lg:top-[58%] bg-[var(--color-primary-dark)] z-0"
      />

      {/* Top Hero Content & Overlapping Dual Photos */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8 pt-8 sm:pt-10 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Headline, Description, Landscape Technician Photo */}
          <div className="lg:col-span-7 flex flex-col">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-extrabold leading-[1.42] tracking-[0.015em] text-[var(--color-heading)] space-y-2.5">
              <span className="block">{data.titleLine1}</span>
              <span className="block">{data.titleLine2}</span>
              <span className="block">
                {data.titleLine3Prefix}{' '}
                <span className="text-[#1877f2]">{data.titleLine3Accent}</span>
              </span>
            </h1>

            <p className="mt-5 sm:mt-6 text-sm sm:text-base lg:text-[16.5px] text-[var(--color-text)] max-w-lg leading-[1.85]">
              {data.description}
            </p>

            {/* Landscape Technician Image Overlapping Navy Band */}
            <div className="mt-6 lg:mt-8 relative w-full h-[220px] sm:h-[280px] lg:h-[310px] xl:h-[330px] overflow-hidden shadow-xl bg-[var(--color-bg-soft)]">
              <Image
                src={data.leftImage}
                alt={data.leftImageAlt}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Tall Portrait Dome Camera Image Overlapping Deeper */}
          <div className="lg:col-span-5">
            <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[520px] xl:h-[550px] overflow-hidden shadow-2xl bg-[var(--color-bg-soft)]">
              <Image
                src={data.rightImage}
                alt={data.rightImageAlt}
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Auto-Sliding Brand Marquee (No Arrows, No Dots) */}
      <div className="relative z-10 w-full py-8 lg:py-10 overflow-hidden">
        <div className="animate-marquee flex items-center gap-4 sm:gap-5 px-2">
          {marqueeBrands.map((brand, idx) => (
            <div
              key={`${brand.id}-${idx}`}
              className="flex flex-col items-center justify-center rounded-2xl bg-[var(--color-card)] px-6 sm:px-8 h-[72px] sm:h-[82px] min-w-[165px] sm:min-w-[195px] shadow-md shrink-0 select-none"
            >
              <span
                className="text-lg sm:text-xl font-extrabold tracking-tight leading-none"
                style={{ color: brand.primaryColor }}
              >
                {brand.name}
              </span>
              {brand.tagline && (
                <span
                  className="mt-1 text-[9px] sm:text-[10px] font-bold tracking-[0.2em] uppercase leading-none"
                  style={{ color: brand.accentColor ?? brand.primaryColor }}
                >
                  {brand.tagline}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
