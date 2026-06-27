import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { StickyCTA } from '@/components/layout/StickyCTA';
import { Hero } from '@/components/landing/Hero';
import { TrustBar } from '@/components/landing/TrustBar';
import { LogoCloud } from '@/components/landing/LogoCloud';
import { Authority } from '@/components/landing/Authority';
import { AssessmentIntro } from '@/components/landing/AssessmentIntro';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { SampleReport } from '@/components/landing/SampleReport';
import { Stats } from '@/components/landing/Stats';
import { WhyUs } from '@/components/landing/WhyUs';
import { Pricing } from '@/components/landing/Pricing';
import { Comparison } from '@/components/landing/Comparison';
import { AddOnsPreview } from '@/components/landing/AddOnsPreview';
import { Testimonials } from '@/components/landing/Testimonials';
import { EditorialSection } from '@/components/landing/EditorialSection';
import { FAQSection } from '@/components/landing/FAQSection';
import { WhatsAppCTA } from '@/components/landing/WhatsAppCTA';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { faqItems } from '@/lib/faq-data';
import { SITE_CONFIG } from '@/lib/constants';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      logo: `${SITE_CONFIG.domain}/logo.png`,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.phone,
        contactType: 'customer service',
      },
    },
    {
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
    {
      '@type': 'Product',
      name: 'Personalize Baby Naming Package',
      description: '40 hand-picked baby names with numerology, rashi alignment, and parent combination analysis.',
      brand: { '@type': 'Brand', name: SITE_CONFIG.name },
      offers: {
        '@type': 'Offer',
        price: '1499',
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '500',
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <LogoCloud />
        <Authority />
        <AssessmentIntro />
        <HowItWorks />
        <SampleReport />
        <Stats />
        <WhyUs />
        <Pricing />
        <Comparison />
        <AddOnsPreview />
        <Testimonials />
        <EditorialSection />
        <FAQSection />
        <WhatsAppCTA />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
