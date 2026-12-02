'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaYoutube,
} from 'react-icons/fa';
import { FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { HomeServiceHeaderData, SocialLinkItem } from '@/types/templates.types';

interface HeaderProps {
  data: HomeServiceHeaderData;
}

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF size={13} />;
    case 'instagram':
      return <FaInstagram size={14} />;
    case 'youtube':
      return <FaYoutube size={15} />;
    case 'linkedin':
      return <FaLinkedinIn size={13} />;
  }
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    data.navLinks[0]?.href ?? '/'
  );

  useEffect(() => {
    const sectionLinks = data.navLinks.filter((l) => l.href.includes('#'));

    const updateActiveSection = () => {
      if (window.scrollY < 120) {
        setActiveHref(data.navLinks[0]?.href ?? '/');
        return;
      }

      const offset = 150;
      let currentHref = data.navLinks[0]?.href ?? '/';

      for (const link of sectionLinks) {
        const id = link.href.split('#')[1];
        if (!id) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          currentHref = link.href;
        }
      }

      setActiveHref(currentHref);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [data.navLinks]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-primary)] text-white shadow-md">
      <div className="relative w-full overflow-hidden">
        {/* Desktop 2-Tier Header */}
        <div className="hidden lg:block relative">
          {/* Top Utility Bar */}
          <div className="relative z-10 bg-[var(--color-primary-dark)] border-b border-white/25">
            <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-9 flex items-center justify-between text-[12.5px] text-white/95">
              {/* Offset for left logo + diagonal stripe */}
              <div className="pl-[300px] xl:pl-[330px] flex items-center gap-4 min-w-0">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <FaMapMarkerAlt
                    size={12}
                    className="text-[var(--color-accent)] shrink-0"
                  />
                  <span className="truncate">{data.address}</span>
                </span>

                <span aria-hidden="true" className="h-3.5 w-px bg-white/30" />

                <a
                  href={data.emailHref}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--color-accent)] transition-colors truncate"
                >
                  <FaEnvelope
                    size={12}
                    className="text-[var(--color-accent)] shrink-0"
                  />
                  <span>{data.email}</span>
                </a>
              </div>

              <div className="flex items-center gap-3.5 shrink-0">
                <span aria-hidden="true" className="h-3.5 w-px bg-white/30" />
                <div className="flex items-center gap-3">
                  {data.socialLinks.map((item, idx) => (
                    <a
                      key={`${item.id}-${idx}`}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="inline-flex h-6 w-6 items-center justify-center rounded text-white hover:text-[var(--color-accent)] transition-colors"
                    >
                      {renderSocialIcon(item.platform)}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Navigation Row */}
          <div className="relative bg-[var(--color-primary)]">
            <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-[66px] flex items-center justify-between gap-4">
              {/* Spacer for left logo block + diagonal stripe */}
              <div className="w-[285px] xl:w-[315px] shrink-0" />

              {/* Nav Links */}
              <nav
                aria-label="Primary navigation"
                className="flex items-center gap-3.5 xl:gap-5 text-[12.5px] xl:text-[13.5px] font-bold tracking-wide"
              >
                {data.navLinks.map((link, idx) => {
                  const isActive = activeHref === link.href;
                  const isServices = link.href === '/#services';
                  return (
                    <Link
                      key={`${link.id}-${idx}`}
                      href={link.href}
                      onClick={() => setActiveHref(link.href)}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap py-2 transition-colors ${
                        isActive
                          ? 'text-[var(--color-accent)]'
                          : 'text-white hover:text-[var(--color-accent)]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isServices && (
                        <FiChevronDown size={14} className="opacity-85 shrink-0" />
                      )}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[var(--color-accent)]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Right Divider + CTA */}
              <div className="relative flex items-center gap-4 shrink-0 h-full z-10">
                <span aria-hidden="true" className="h-7 w-px bg-white/30" />
                <a
                  href={data.ctaHref}
                  className="relative inline-flex items-center gap-3 pl-7 pr-2 xl:pr-4 h-[58px] self-end text-[var(--color-primary-dark)] group"
                >
                  {/* Full-bleed slanted golden background extending to right viewport edge */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 -right-[50vw] bg-[var(--color-accent)] group-hover:brightness-105 rounded-tl-xl -skew-x-[20deg] origin-bottom-left transition-all"
                  />
                  <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--color-primary-dark)] shadow-sm shrink-0">
                    <FaPhoneAlt size={14} />
                  </span>
                  <span className="relative z-10 flex flex-col leading-tight whitespace-nowrap">
                    <span className="text-[11px] font-semibold text-[var(--color-primary-dark)]/90">
                      {data.ctaLabel}
                    </span>
                    <span className="text-[13.5px] xl:text-[14.5px] font-extrabold text-[var(--color-primary-dark)]">
                      {data.ctaPhone}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Left Logo Overlay + Bold Slanted White & Gold Stripes */}
          <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-20">
            <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-full relative">
              <div className="pointer-events-auto absolute left-0 lg:left-2 top-0 bottom-0 w-[235px] xl:w-[260px] flex items-end pb-1">
                <Link
                  href="/"
                  onClick={() => setActiveHref(data.navLinks[0]?.href ?? '/')}
                  className="relative z-10 flex items-center pr-3"
                >
                  <Image
                    src={data.logo}
                    alt={data.logoAlt}
                    width={520}
                    height={160}
                    unoptimized
                    priority
                    className="h-[62px] xl:h-[72px] w-auto object-contain"
                  />
                </Link>

                {/* Bold Slanted White + Gold Accent Stripes */}
                <span
                  aria-hidden="true"
                  className="absolute -right-1 top-[-10px] bottom-[-10px] w-3.5 bg-white -skew-x-[24deg]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-[18px] top-[-10px] bottom-[-10px] w-3.5 bg-[var(--color-accent)] -skew-x-[24deg]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="lg:hidden bg-[var(--color-primary)] border-b border-white/10">
          <div className="max-w-[1280px] mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
            <Link
              href="/"
              onClick={() => {
                setActiveHref(data.navLinks[0]?.href ?? '/');
                setMobileOpen(false);
              }}
              className="flex items-center shrink-0"
            >
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={380}
                height={110}
                unoptimized
                priority
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={data.ctaHref}
                aria-label={data.ctaLabel}
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-accent)] px-3 py-2 text-[12px] font-bold text-[var(--color-primary-dark)]"
              >
                <FaPhoneAlt size={12} />
                <span className="hidden sm:inline">{data.ctaPhone}</span>
              </a>

              <button
                type="button"
                aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="p-2 text-white hover:text-[var(--color-accent)] transition-colors"
              >
                {mobileOpen ? <FiX size={26} /> : <FiMenu size={26} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 z-50 bg-[var(--color-primary-dark)] border-t border-white/15 shadow-xl px-4 py-5 space-y-4">
          <nav className="flex flex-col gap-1.5">
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`${link.id}-${idx}`}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-4 py-2.5 text-sm font-semibold tracking-wide transition-colors ${
                    isActive
                      ? 'bg-white/10 text-[var(--color-accent)] border-l-4 border-[var(--color-accent)]'
                      : 'text-white/90 hover:bg-white/5 hover:text-[var(--color-accent)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-white/15 space-y-3 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <FaMapMarkerAlt size={12} className="text-[var(--color-accent)] shrink-0" />
              <span>{data.address}</span>
            </div>
            <a
              href={data.emailHref}
              className="flex items-center gap-2 hover:text-[var(--color-accent)]"
            >
              <FaEnvelope size={12} className="text-[var(--color-accent)] shrink-0" />
              <span>{data.email}</span>
            </a>

            <a
              href={data.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-bold text-[var(--color-primary-dark)] shadow-sm"
            >
              <FaPhoneAlt size={13} />
              <span>
                {data.ctaLabel}: {data.ctaPhone}
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
