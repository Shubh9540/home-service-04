'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { HomeServiceFaqData } from '@/types/templates.types';

interface FaqProps {
  data: HomeServiceFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    data.items.length > 0 ? 0 : null
  );

  return (
    <section
      id="faqs"
      className="relative w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      {/* Bottom-Left Navy & Golden Quarter-Circle Decorative Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-0 bottom-0 w-56 h-44 rounded-tr-[180px] bg-[var(--color-primary)] border-t-[5px] border-r-[5px] border-[var(--color-accent)] z-0"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Eyebrow, Heading, Description & Overlapping CCTV Camera */}
          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <div className="flex items-center gap-3 mb-3">
              <span
                aria-hidden="true"
                className="w-8 h-[3px] rounded-full bg-[var(--color-accent)] shrink-0"
              />
              <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                {data.eyebrow}
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight text-[var(--color-heading)] mb-4">
              <span className="block">{data.titleLine1}</span>
              <span className="block">{data.titleLine2}</span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed max-w-md mb-8 lg:mb-10">
              {data.description}
            </p>

            {/* Camera Image Card with Navy & Gold Corner Accent */}
            <div className="relative w-full max-w-[300px] sm:max-w-[320px] rounded-2xl overflow-hidden shadow-lg border-2 border-[var(--color-border)] bg-[var(--color-bg-soft)]">
              <div className="relative w-full h-[180px] sm:h-[195px]">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  fill
                  unoptimized
                  sizes="320px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Clean Minimalist Accordion */}
          <div className="lg:col-span-7 min-w-0 divide-y divide-[var(--color-border)] border-b border-[var(--color-border)]">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={`${item.id}-${idx}`} className="py-4 sm:py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left group"
                  >
                    <span
                      className={`text-sm sm:text-base font-bold leading-snug transition-colors ${
                        isOpen
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-heading)] group-hover:text-[var(--color-accent)]'
                      }`}
                    >
                      {item.question}
                    </span>

                    <span
                      className={`shrink-0 transition-colors ${
                        isOpen
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-heading)] group-hover:text-[var(--color-accent)]'
                      }`}
                    >
                      {isOpen ? <FiMinus size={18} /> : <FiPlus size={18} />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="mt-2.5 pr-8 text-sm text-[var(--color-text)] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
