'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  FiArrowRight,
  FiCheckCircle,
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiTag,
  FiUser,
} from 'react-icons/fi';
import { HomeServiceContactData } from '@/types/templates.types';

interface ContactProps {
  data: HomeServiceContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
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
            <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.16em] text-[var(--color-heading)] shrink-0">
              <FiMail size={16} className="text-[var(--color-accent)]" />
              <span>{data.eyebrow}</span>
            </div>
            <span
              aria-hidden="true"
              className="w-16 sm:w-20 h-[2px] bg-[var(--color-accent)] rounded-full"
            />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight text-[var(--color-heading)]">
            {data.titlePrefix}{' '}
            <span className="text-[var(--color-accent)]">{data.titleAccent}</span>
          </h2>
        </div>

        {/* Unified Rounded Card: Top Support Banner + Bottom Form */}
        <div className="rounded-2xl bg-[var(--color-card)] shadow-[0_12px_36px_var(--color-shadow)] border border-[var(--color-border)] overflow-hidden">
          {/* Top Banner Photo with Slanted Contact Us Badge */}
          <div className="relative w-full h-[210px] sm:h-[260px] lg:h-[290px] overflow-hidden bg-[var(--color-bg-soft)]">
            <Image
              src={data.image}
              alt={data.imageAlt}
              fill
              unoptimized
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-top"
            />

            {/* Subtle Diagonal White Hatch Lines Along Bottom Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 opacity-35"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(125deg, rgba(255,255,255,0.75) 0 1px, transparent 1px 14px)',
              }}
            />

            {/* Bottom-Left Overlapping Golden Slanted Badge */}
            <div className="absolute left-6 sm:left-8 -bottom-0.5 z-10 inline-flex items-stretch">
              <span
                aria-hidden="true"
                className="w-2 bg-[var(--color-primary-dark)]"
              />
              <div
                className="bg-[var(--color-accent)] text-white font-extrabold text-lg sm:text-2xl px-6 sm:px-8 py-2.5 sm:py-3 pr-10 shadow-md"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, calc(100% - 16px) 100%, 0 100%)',
                }}
              >
                {data.bannerBadge}
              </div>
            </div>

            {/* Bottom-Right Golden Curved Accent */}
            <svg
              viewBox="0 0 80 120"
              className="pointer-events-none absolute right-0 bottom-0 w-14 sm:w-20 h-24 sm:h-32"
              aria-hidden="true"
            >
              <path d="M80 0 Q15 50 0 120 L80 120 Z" fill="var(--color-accent)" />
            </svg>
          </div>

          {/* Bottom Form Area */}
          <div className="p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                  <FiCheckCircle size={28} />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-heading)]">
                  {data.successTitle}
                </h3>
                <p className="text-sm sm:text-base text-[var(--color-text)] max-w-md mx-auto">
                  {data.successMessage}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3 text-sm font-semibold text-white transition-colors"
                >
                  {data.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1: 4 Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  <div>
                    <label className="block text-xs sm:text-[13px] font-bold text-[var(--color-heading)] mb-1.5">
                      {data.nameLabel}{' '}
                      <span className="text-[var(--color-accent)]">*</span>
                    </label>
                    <div className="relative">
                      <FiUser
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-heading)]"
                      />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={data.namePlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] focus:border-[var(--color-primary)] bg-[var(--color-bg-main)] pl-10 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-[13px] font-bold text-[var(--color-heading)] mb-1.5">
                      {data.emailLabel}{' '}
                      <span className="text-[var(--color-accent)]">*</span>
                    </label>
                    <div className="relative">
                      <FiMail
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-heading)]"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={data.emailPlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] focus:border-[var(--color-primary)] bg-[var(--color-bg-main)] pl-10 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-[13px] font-bold text-[var(--color-heading)] mb-1.5">
                      {data.phoneLabel}{' '}
                      <span className="text-[var(--color-accent)]">*</span>
                    </label>
                    <div className="relative">
                      <FiPhone
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-heading)]"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={data.phonePlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] focus:border-[var(--color-primary)] bg-[var(--color-bg-main)] pl-10 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs sm:text-[13px] font-bold text-[var(--color-heading)] mb-1.5">
                      {data.subjectLabel}{' '}
                      <span className="text-[var(--color-accent)]">*</span>
                    </label>
                    <div className="relative">
                      <FiTag
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-heading)]"
                      />
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder={data.subjectPlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] focus:border-[var(--color-primary)] bg-[var(--color-bg-main)] pl-10 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 2: Message Textarea + Send Message Button */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
                  <div className="lg:col-span-9">
                    <label className="block text-xs sm:text-[13px] font-bold text-[var(--color-heading)] mb-1.5">
                      {data.messageLabel}{' '}
                      <span className="text-[var(--color-accent)]">*</span>
                    </label>
                    <div className="relative">
                      <FiMessageSquare
                        size={15}
                        className="pointer-events-none absolute left-3.5 top-3.5 text-[var(--color-heading)]"
                      />
                      <textarea
                        rows={2}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={data.messagePlaceholder}
                        className="w-full rounded-lg border border-[var(--color-border)] focus:border-[var(--color-primary)] bg-[var(--color-bg-main)] pl-10 pr-3.5 py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors resize-y"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-4 text-sm sm:text-[15px] font-bold text-white shadow-sm transition-colors"
                    >
                      <span>{data.submitLabel}</span>
                      <FiArrowRight
                        size={17}
                        className="text-[var(--color-accent)] shrink-0"
                      />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
