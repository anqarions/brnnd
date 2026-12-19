'use client';

import { useState } from 'react';
import {
  AboutSnapshotSection,
  BrandsMarqueeSection,
  FeaturedWorkSection,
  HeroSection,
  ServicesSection,
  TestimonialsSection,
} from '@/components/sections';
import { CaseStudyModal, ContactModal } from '@/components/modals';
import type { CaseStudy } from '@/types';

export default function HomePage() {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [contactTitle, setContactTitle] = useState<string | null>(null);

  return (
    <>
      <HeroSection onBookDemo={() => setContactTitle('Book a demo')} />
      <BrandsMarqueeSection />
      <AboutSnapshotSection />
      <FeaturedWorkSection onSelectCase={setActiveCase} />
      <ServicesSection onInquire={(serviceTitle) => setContactTitle(serviceTitle)} />
      <TestimonialsSection />

      <CaseStudyModal
        item={activeCase}
        onClose={() => setActiveCase(null)}
        onStartProject={(title) => setContactTitle(title)}
      />
      <ContactModal
        open={Boolean(contactTitle)}
        title={contactTitle || 'Book a demo'}
        onClose={() => setContactTitle(null)}
      />
    </>
  );
}
