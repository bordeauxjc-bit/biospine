import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { TrustBar } from '@/components/home/TrustBar';
import { ServicesGrid } from '@/components/home/ServicesGrid';
import { AboutPreview } from '@/components/home/AboutPreview';
import { LocationSection } from '@/components/home/LocationSection';
import { BlogPreview } from '@/components/home/BlogPreview';
import { JsonLd } from '@/components/seo/JsonLd';
import { faqSchema } from '@/components/seo/schemas';
import { Section } from '@/components/ui/Section';
import { LinkButton } from '@/components/ui/Button';
import { FaqList } from '@/components/ui/FaqList';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = buildMetadata({
  title: 'Chiropractor & DOT Physicals in Lake City, SC',
  description: siteConfig.description,
  path: '/',
});

const faqs = [
  {
    question: 'Do I need a referral to see a chiropractor?',
    answer:
      'Many patients schedule directly, but referral and coverage rules can vary by plan. Call our office at ' +
      siteConfig.phone +
      ' before your visit if you plan to use insurance.',
  },
  {
    question: 'What should I expect at my first appointment?',
    answer:
      'Plan on about 45–60 minutes. Dr. Jordan reviews how the problem started, examines the relevant joints, muscles, and nerves, and explains the findings. Treatment may begin that day when the exam supports it.',
  },
  {
    question: 'Do you accept insurance?',
    answer:
      'BioSpine accepts Medicare. Please call our office to ask about any other plan and confirm your specific coverage before your visit.',
  },
  {
    question: 'How long until I feel better?',
    answer:
      'Recovery time depends on the condition, your health history, and your response to care. Dr. Jordan explains a starting plan and tracks changes in comfort, movement, and daily activity at follow-up visits.',
  },
  {
    question: 'Is chiropractic care safe?',
    answer:
      'All health care has potential benefits and risks. Dr. Jordan reviews your history, examines you, and explains whether chiropractic care is appropriate before treatment. He is licensed in South Carolina (License #4099).',
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <AboutPreview />

      <Section tone="white">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="text-balance">
              First visits and insurance
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed">
              Bring your ID, insurance card and a list of medications. Allow
              45–60 minutes for your first chiropractic visit.
            </p>
            <div className="mt-8">
              <LinkButton href="/insurance-and-costs" variant="outline">
                Check coverage and costs
              </LinkButton>
            </div>
          </div>

          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </Section>

      <BlogPreview />
      <LocationSection />

      <JsonLd id="ld-home-faq" data={faqSchema(faqs)} />
    </>
  );
}
