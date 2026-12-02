import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { HomeServiceTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Services } from '@/components/sections/Services';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as HomeServiceTemplateData;
  const sections = data.categories.HomeService.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.HomeServiceHero2} />,
    AboutUs: (
      <AboutUs data={sections.AboutUs.variants.HomeServiceAboutUs2} />
    ),
    WhyChooseUs: (
      <WhyChooseUs data={sections.WhyChooseUs.variants.HomeServiceWhyChooseUs2} />
    ),
    Services: <Services data={sections.Services.variants.HomeServiceServices2} />,
    Testimonials: (
      <Testimonials
        data={sections.Testimonials.variants.HomeServiceTestimonials2}
      />
    ),
    Faq: <Faq data={sections.Faq.variants.HomeServiceFaq2} />,
    Contact: <Contact data={sections.Contact.variants.HomeServiceContact2} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
