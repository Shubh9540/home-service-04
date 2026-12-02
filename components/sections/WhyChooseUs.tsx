import type { ReactNode } from 'react';
import Image from 'next/image';
import { FaAward, FaHeadset, FaShieldAlt, FaTools } from 'react-icons/fa';
import {
  HomeServiceWhyChooseUsData,
  HomeServiceWhyChooseUsItem,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: HomeServiceWhyChooseUsData;
}

const ICON_MAP: Record<HomeServiceWhyChooseUsItem['icon'], ReactNode> = {
  shield: <FaShieldAlt size={22} />,
  tools: <FaTools size={20} />,
  award: <FaAward size={22} />,
  headset: <FaHeadset size={22} />,
};

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
      className="relative w-full overflow-hidden bg-[var(--color-primary-dark)] py-8 lg:py-14"
    >
      {/* Right-Side Full-Color CCTV Camera Background Photo */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%]">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          unoptimized
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-right opacity-30 lg:opacity-100"
        />
        {/* Smooth Left-to-Right Navy Fade into Full-Color Camera */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary-dark)] via-[var(--color-primary-dark)]/75 to-transparent"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="max-w-xl lg:max-w-[56%]">
          <div className="flex items-center gap-3 mb-3">
            <span
              aria-hidden="true"
              className="w-7 h-2.5 rounded-full bg-[var(--color-accent)] shrink-0"
            />
            <p className="text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.18em] text-white">
              {data.eyebrow}
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight text-white">
            <span className="block">{data.titleLine1}</span>
            <span className="block text-[var(--color-accent)]">
              {data.titleAccent}
            </span>
          </h2>

          {/* Tapered Golden Underline Accent */}
          <svg
            viewBox="0 0 360 12"
            className="w-64 sm:w-80 h-3 mt-1.5 mb-4"
            aria-hidden="true"
          >
            <path
              d="M2 8 Q180 0 358 8 Q180 5 2 8 Z"
              fill="var(--color-accent)"
            />
          </svg>

          <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-8 lg:mb-10">
            {data.description}
          </p>

          {/* 2x2 Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
            {data.items.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className={`flex items-center gap-4 min-w-0 ${
                  idx % 2 === 1 ? 'sm:border-l sm:border-white/15 sm:pl-8' : ''
                }`}
              >
                <div className="h-12 w-12 rounded-xl border-2 border-[var(--color-accent)] bg-[var(--color-primary)]/70 text-[var(--color-accent)] flex items-center justify-center shrink-0">
                  {ICON_MAP[item.icon]}
                </div>
                <h3 className="text-sm sm:text-[15px] font-semibold text-white leading-snug">
                  <span className="block">{item.titleLine1}</span>
                  <span className="block">{item.titleLine2}</span>
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
