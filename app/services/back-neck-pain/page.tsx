import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarDays, CheckCircle2, Phone } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section, SectionHeading } from '@/components/ui/Section';
import { LinkButton } from '@/components/ui/Button';
import { BookingButton } from '@/components/BookingButton';
import { FaqList } from '@/components/ui/FaqList';
import { ClinicalSources } from '@/components/ui/ClinicalSources';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbSchema, faqSchema, medicalTherapySchema } from '@/components/seo/schemas';
import { buildMetadata } from '@/lib/seo';
import { staticPageClinicalSources } from '@/lib/clinical-sources';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = buildMetadata({
  title: 'Back & Neck Pain Chiropractor in Lake City, SC',
  description:
    'See Dr. Chucky Jordan in Lake City, SC for back pain, neck stiffness or sciatica. Learn what the exam includes and when to bring prior imaging.',
  path: '/services/back-neck-pain',
});

const concerns = [
  'New or recurring low back pain',
  'Neck pain and restricted movement',
  'Sciatic-type pain into the hip or leg',
  'Work- or posture-related stiffness',
  'Pain after lifting, travel, or a minor injury',
  'Headaches associated with neck tension',
];

const faqs = [
  {
    question: 'Do I need imaging before my first visit?',
    answer:
      'Not necessarily. Dr. Jordan begins with your history and a physical examination. Imaging is recommended only when the findings suggest it could change the diagnosis or care plan.',
  },
  {
    question: 'Can chiropractic care help sciatica?',
    answer:
      'Some sciatic-type symptoms respond to conservative care, but the cause matters. Your examination is used to determine whether chiropractic care is appropriate or whether another provider or imaging should come first.',
  },
  {
    question: 'Will I be adjusted during the first visit?',
    answer:
      'If the examination shows that an adjustment is appropriate, treatment may begin during the first visit. Dr. Jordan will explain the findings and obtain your consent before treatment.',
  },
  {
    question: 'Do you accept insurance for back and neck pain care?',
    answer: `BioSpine accepts Medicare. Call ${siteConfig.phone} to ask about any other plan and confirm your specific coverage before the visit.`,
  },
  {
    question: 'Does BioSpine prescribe back pain medicine?',
    answer:
      'No. BioSpine provides non-drug chiropractic evaluation and conservative musculoskeletal care. If your symptoms require medication management or another medical service, Dr. Jordan will explain that and recommend the appropriate next step.',
  },
];

const regionalGuides = [
  {
    href: '/conditions/low-back-pain',
    title: 'Low back pain',
    description: 'Common symptom patterns, examination steps, and urgent warning signs.',
  },
  {
    href: '/conditions/sciatica',
    title: 'Sciatica and leg pain',
    description: 'How radiating leg symptoms are evaluated before conservative care begins.',
  },
  {
    href: '/conditions/neck-pain',
    title: 'Neck pain',
    description: 'Evaluation for stiffness, restricted motion, shoulder-blade pain, and arm symptoms.',
  },
  {
    href: '/services/headache-migraine-care',
    title: 'Neck pain with headaches',
    description: 'What to discuss if neck stiffness and headaches happen together.',
  },
  {
    href: '/areas-we-serve',
    title: 'Pee Dee communities served',
    description: 'Directions to BioSpine’s single Lake City office from nearby communities.',
  },
] as const;

export default function BackNeckPainPage() {
  return (
    <>
      <PageHeader
        eyebrow="Back & neck pain"
        title="Back and neck pain care in Lake City, SC"
        description="Tell Dr. Jordan where it hurts and which movements bring it on, from turning to check a blind spot to lifting at work."
        booking
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: 'Back & neck pain', href: '/services/back-neck-pain' },
        ]}
      />

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Start with the cause"
              title="What can cause back or neck pain?"
              description="Back and neck pain can come from irritated joints, strained tissue, work habits, an old injury, or a problem that needs referral. The first job is deciding which situation you are dealing with."
            />
          </div>
          <div className="lg:col-span-7">
            <h3 className="label-muted">Common reasons patients call</h3>
            <ul role="list" className="mt-5 grid gap-3 sm:grid-cols-2">
              {concerns.map((concern) => (
                <li key={concern} className="flex items-start gap-3 border-t border-brand-ink/12 pt-4 text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden />
                  {concern}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="sand">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Lake City office"
              title="Back pain care for the Pee Dee"
              description="BioSpine has one office at 214 John Street in Lake City. Patients travel here from Florence, Kingstree, Hemingway, Pamplico, Scranton, Coward, and other nearby communities."
            />
          </div>
          <ul role="list" className="lg:col-span-7">
            {regionalGuides.map((guide) => (
              <li key={guide.href} className="border-t border-brand-ink/15 py-5 first:border-t-2 first:border-brand-green">
                <Link href={guide.href} className="group block">
                  <h2 className="!text-xl transition-colors group-hover:text-brand-green-dark">
                    {guide.title}
                  </h2>
                  <p className="mt-2 text-slate-600">{guide.description}</p>
                  <span className="mt-3 inline-flex text-sm font-medium text-brand-green-dark underline decoration-brand-green/35 underline-offset-4 group-hover:decoration-brand-green">
                    Read the guide
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="cream">
        <div className="grid gap-10 lg:grid-cols-3">
          {[
            ['Listen and examine', 'Your history, movement, strength, and relevant orthopedic or neurological findings guide the visit.'],
            ['Explain the findings', 'You will hear what appears to be driving the pain, what can be treated here, and what would require referral.'],
            ['Know when to change course', 'Pain, motion, sleep, work, and other affected activity are rechecked. If those measures stall, the plan is reconsidered instead of extended automatically.'],
          ].map(([title, text]) => (
            <article key={title} className="border-t-2 border-brand-green pt-5">
              <h2 className="!text-2xl">{title}</h2>
              <p className="mt-3 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Questions" title="Before your visit" />
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </Section>

      <ClinicalSources sources={staticPageClinicalSources.backAndNeck} />

      <Section tone="ink">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="!text-white">Book a back or neck exam</h2>
          <p className="mt-4 text-lg text-slate-300">Visit BioSpine at {siteConfig.address.full}, or contact the office to discuss an appointment.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <BookingButton placement="service" size="lg">
              <CalendarDays className="h-4 w-4" aria-hidden /> Book on Zocdoc
            </BookingButton>
            <LinkButton href={`tel:${siteConfig.phoneE164}`} variant="outline" size="lg" className="!border-white/40 !text-white hover:!bg-white/10">
              <Phone className="h-4 w-4" aria-hidden /> Call {siteConfig.phone}
            </LinkButton>
          </div>
        </div>
      </Section>

      <JsonLd id="ld-back-neck-therapy" data={medicalTherapySchema({
        name: 'Conservative Chiropractic Care for Back and Neck Pain',
        description: 'Evaluation and conservative chiropractic care for back pain, neck pain, sciatica, and related mobility problems in Lake City, South Carolina.',
        url: `${siteConfig.url}/services/back-neck-pain`,
        indications: concerns,
      })} />
      <JsonLd id="ld-back-neck-faq" data={faqSchema(faqs)} />
      <JsonLd id="ld-back-neck-breadcrumb" data={breadcrumbSchema([
        { name: 'Home', url: `${siteConfig.url}/` },
        { name: 'Services', url: `${siteConfig.url}/services` },
        { name: 'Back & Neck Pain', url: `${siteConfig.url}/services/back-neck-pain` },
      ])} />
    </>
  );
}
