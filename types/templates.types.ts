export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  quickLinks: NavLinkItem[];
  emailLabel: string;
  email: string;
  emailHref: string;
  phoneLabel: string;
  phone: string;
  phoneHref: string;
  addressLabel: string;
  address: string;
  socialLinks: SocialLinkItem[];
  copyrightPrefix: string;
  copyrightBrand: string;
  copyrightSuffix: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByHref: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'youtube' | 'linkedin';
  label: string;
  href: string;
}

export interface HomeServiceHeaderData {
  logo: string;
  logoAlt: string;
  address: string;
  email: string;
  emailHref: string;
  socialLinks: SocialLinkItem[];
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaPhone: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroBrandItem {
  id: string;
  name: string;
  tagline?: string;
  primaryColor: string;
  accentColor?: string;
}

export interface HomeServiceHeroData {
  titleLine1: string;
  titleLine2: string;
  titleLine3Prefix: string;
  titleLine3Accent: string;
  description: string;
  leftImage: string;
  leftImageAlt: string;
  rightImage: string;
  rightImageAlt: string;
  brands: HeroBrandItem[];
}

export interface HomeServiceAboutUsData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  titleLine2: string;
  description: string;
  mainImage: string;
  mainImageAlt: string;
  cameraImage: string;
  cameraImageAlt: string;
  experienceCount: number;
  experienceSuffix: string;
  experienceLabelLine1: string;
  experienceLabelLine2: string;
  featureTitle: string;
  featureDescription: string;
  previewImage: string;
  previewImageAlt: string;
}

export interface HomeServiceWhyChooseUsItem {
  id: string;
  icon: 'shield' | 'tools' | 'award' | 'headset';
  titleLine1: string;
  titleLine2: string;
}

export interface HomeServiceWhyChooseUsData {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  description: string;
  items: HomeServiceWhyChooseUsItem[];
  image: string;
  imageAlt: string;
}

export interface HomeServiceItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  image: string;
  imageAlt: string;
}

export interface HomeServiceServicesData {
  titlePrefix: string;
  titleAccent: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: HomeServiceItem[];
}

export interface HomeServiceContactData {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  bannerBadge: string;
  image: string;
  imageAlt: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  subjectLabel: string;
  subjectPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  avatarAlt: string;
}

export interface HomeServiceTestimonialsData {
  titlePrefix: string;
  titleAccent: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HomeServiceFaqData {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  image: string;
  imageAlt: string;
  items: FaqItem[];
}

export interface HomeComponentEntry {
  key: 'Hero' | 'AboutUs' | 'WhyChooseUs' | 'Services' | 'Testimonials' | 'Faq' | 'Contact';
  component: string;
}

export interface HomeServiceTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
    Footer: FooterData;
  };
  categories: {
    HomeService: {
      sections: {
        Header: {
          variants: {
            HomeServiceHeader2: HomeServiceHeaderData;
          };
        };
        Hero: {
          variants: {
            HomeServiceHero2: HomeServiceHeroData;
          };
        };
        AboutUs: {
          variants: {
            HomeServiceAboutUs2: HomeServiceAboutUsData;
          };
        };
        WhyChooseUs: {
          variants: {
            HomeServiceWhyChooseUs2: HomeServiceWhyChooseUsData;
          };
        };
        Services: {
          variants: {
            HomeServiceServices2: HomeServiceServicesData;
          };
        };
        Testimonials: {
          variants: {
            HomeServiceTestimonials2: HomeServiceTestimonialsData;
          };
        };
        Faq: {
          variants: {
            HomeServiceFaq2: HomeServiceFaqData;
          };
        };
        Contact: {
          variants: {
            HomeServiceContact2: HomeServiceContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: HomeComponentEntry[];
    };
  };
}
