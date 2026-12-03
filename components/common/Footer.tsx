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
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF size={14} />;
    case 'instagram':
      return <FaInstagram size={15} />;
    case 'youtube':
      return <FaYoutube size={15} />;
    case 'linkedin':
      return <FaLinkedinIn size={14} />;
  }
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full overflow-hidden bg-[var(--color-primary-dark)] text-white">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-10 pb-8">
        {/* Top Centered Brand Logo */}
        <div className="flex justify-center mb-7">
          <Link href="/" className="inline-flex items-center">
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={520}
              height={160}
              unoptimized
              className="h-14 sm:h-16 lg:h-[72px] w-auto object-contain"
            />
          </Link>
        </div>

        {/* Horizontal Quick Links with Golden Dividers */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mb-8 text-xs sm:text-sm font-medium text-white/90"
        >
          {data.quickLinks.map((link, idx) => (
            <div
              key={`${link.id}-${idx}`}
              className="inline-flex items-center gap-4"
            >
              <Link
                href={link.href}
                className="hover:text-[var(--color-accent)] transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
              {idx < data.quickLinks.length - 1 && (
                <span
                  aria-hidden="true"
                  className="h-3.5 w-[1.5px] bg-[var(--color-accent)]"
                />
              )}
            </div>
          ))}
        </nav>

        {/* Contact Info Row */}
        <div className="w-full max-w-[300px] mx-auto md:max-w-none flex flex-col md:flex-row items-start md:items-center justify-center gap-5 md:gap-8 lg:gap-10 mb-8">
          {/* Email Us */}
          <a
            href={data.emailHref}
            className="flex items-center gap-3.5 group w-full md:w-auto"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-primary-dark)] shrink-0 shadow-sm">
              <FaEnvelope size={16} />
            </span>
            <div className="text-left min-w-0">
              <p className="text-xs sm:text-[13px] font-bold text-white">
                {data.emailLabel}
              </p>
              <p className="text-xs sm:text-sm text-white/85 group-hover:text-[var(--color-accent)] transition-colors break-all">
                {data.email}
              </p>
            </div>
          </a>

          <span
            aria-hidden="true"
            className="hidden md:block h-9 w-px bg-white/25"
          />

          {/* Call Us */}
          <a
            href={data.phoneHref}
            className="flex items-center gap-3.5 group w-full md:w-auto"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-primary-dark)] shrink-0 shadow-sm">
              <FaPhoneAlt size={15} />
            </span>
            <div className="text-left min-w-0">
              <p className="text-xs sm:text-[13px] font-bold text-white">
                {data.phoneLabel}
              </p>
              <p className="text-xs sm:text-sm text-white/85 group-hover:text-[var(--color-accent)] transition-colors">
                {data.phone}
              </p>
            </div>
          </a>

          <span
            aria-hidden="true"
            className="hidden md:block h-9 w-px bg-white/25"
          />

          {/* Our Address */}
          <div className="flex items-center gap-3.5 w-full md:w-auto">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-primary-dark)] shrink-0 shadow-sm">
              <FaMapMarkerAlt size={16} />
            </span>
            <div className="text-left min-w-0">
              <p className="text-xs sm:text-[13px] font-bold text-white">
                {data.addressLabel}
              </p>
              <p className="text-xs sm:text-sm text-white/85">
                {data.address}
              </p>
            </div>
          </div>
        </div>

        {/* Social Icons Row */}
        <div className="flex items-center justify-center gap-3.5 mb-8">
          {data.socialLinks.map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-primary-dark)] transition-colors"
            >
              {renderSocialIcon(item.platform)}
            </a>
          ))}
        </div>

        {/* Bottom Copyright & Powered By Lestow with Side Lines */}
        <div className="flex items-center gap-4 text-center text-xs sm:text-sm text-white/85">
          <span
            aria-hidden="true"
            className="hidden sm:block flex-1 h-px bg-white/25"
          />
          <p className="mx-auto">
            {data.copyrightPrefix}{' '}
            <span className="font-bold text-[var(--color-accent)]">
              {data.copyrightBrand}
            </span>{' '}
            {data.copyrightSuffix} | {data.poweredByPrefix}{' '}
            <a
              href={data.poweredByHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-accent)] hover:underline"
            >
              {data.poweredByLabel}
            </a>
          </p>
          <span
            aria-hidden="true"
            className="hidden sm:block flex-1 h-px bg-white/25"
          />
        </div>
      </div>
    </footer>
  );
}
