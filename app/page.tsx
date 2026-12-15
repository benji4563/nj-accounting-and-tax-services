import { Hero } from '@/components/home/Hero';
import { ProofStrip } from '@/components/home/ProofStrip';
import { EmotionalRecognition } from '@/components/home/EmotionalRecognition';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { WhoWeFit } from '@/components/home/WhoWeFit';
import { FirstThirtyDays } from '@/components/home/FirstThirtyDays';
import { WhatYouGet } from '@/components/home/WhatYouGet';
import { Testimonials } from '@/components/home/Testimonials';
import { PricingPreview } from '@/components/home/PricingPreview';
import { CtaDrop } from '@/components/home/CtaDrop';
import { StructuredData } from '@/components/seo/StructuredData';
import {
  professionalServiceJsonLd,
  pricingFaqJsonLd,
} from '@/lib/structured-data';

export default function HomePage() {
  return (
    <>
      {/* FAQPage on the homepage was a gap in the 2026-09-25 GEO audit
          (schema_jsonld scored 8/16). The questions are the pricing FAQs,
          which are the ones AI assistants actually get asked. */}
      <StructuredData data={[professionalServiceJsonLd, pricingFaqJsonLd]} />
      {/* 2026-12-15: MeetNjock removed from the homepage so the company, not
          the founder, leads. The component and PersonalBio are untouched and
          still render on /about, which keeps the E-E-A-T signal where it
          belongs. Schema still names Njock as founder — see lib/structured-data.ts. */}
      <Hero />
      <ProofStrip />
      <EmotionalRecognition />
      <ServicesGrid />
      <WhoWeFit />
      <FirstThirtyDays />
      <WhatYouGet />
      <Testimonials />
      <PricingPreview />
      <CtaDrop />
    </>
  );
}
