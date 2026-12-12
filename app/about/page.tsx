import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section, SectionHeading } from '@/components/ui/Section';
import { LinkButton } from '@/components/ui/Button';
import { BookingButton } from '@/components/BookingButton';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { doctorSchema, breadcrumbSchema } from '@/components/seo/schemas';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = buildMetadata({
  title: `${siteConfig.doctor.name}, Lake City Chiropractor`,
  description: `Meet ${siteConfig.doctor.fullName}, ${siteConfig.doctor.credential}. Review his education, credentials, military service, and approach to chiropractic care in Lake City, SC.`,
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={`Meet ${siteConfig.doctor.name}, ${siteConfig.doctor.credential}`}
        description="Dr. Jordan has practiced chiropractic in Lake City since 2015. He also performs DOT physicals for commercial drivers."
        booking
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]}
      />

      <Section tone="white">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <div className="relative aspect-square overflow-hidden rounded-sm bg-brand-sand ring-1 ring-brand-ink/10">
                <Image
                  src="/images/dr-jordan.jpg"
                  alt={`${siteConfig.doctor.name}, ${siteConfig.doctor.credential} at BioSpine Health and Wellness in Lake City, SC`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-5">
                <p className="font-display text-2xl font-semibold text-brand-ink">
                  {siteConfig.doctor.name}
                </p>
                <p className="text-slate-600">{siteConfig.doctor.title}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 prose-biospine">
            <h2 className="!mt-0">From Mullins to Lake City</h2>
            <p>
              {siteConfig.doctor.name} is a Doctor of Chiropractic and owner of{' '}
              {siteConfig.legalName} at {siteConfig.address.full}. After beginning
              practice in Lake City in {siteConfig.doctor.practiceStartYear}, he
              opened BioSpine in {siteConfig.doctor.bioSpineOpeningYear}.
            </p>
            <p>
              Dr. Jordan treats back and neck pain, sciatica, headache patterns
              linked to the neck, sports and auto injuries, arthritic stiffness,
              and selected chronic tendon problems. He also performs DOT
              physicals as an FMCSA-listed certified Medical Examiner. See{' '}
              <Link href="/services/dot-physicals#dot-paperwork">DOT exam paperwork</Link> or{' '}
              <Link href="/locations/lake-city">directions to 214 John Street</Link>.
            </p>

            <h3>Education and service</h3>
            <p>
              Raised in Mullins, South Carolina, Dr. Jordan served in the{' '}
              {siteConfig.doctor.militaryService}. He completed{' '}
              {siteConfig.doctor.sportsMedicineEducation}, earned his Doctor of
              Chiropractic degree from {siteConfig.doctor.education} in{' '}
              {siteConfig.doctor.graduationYear}, and completed a master&rsquo;s
              degree in Nutrition and Human Performance at Logan University in
              2019.
            </p>
            <p>
              He holds South Carolina chiropractic license #4099 and National Board of
              Chiropractic Examiners certification. His public provider record
              also identifies him by NPI {siteConfig.doctor.npi}.
            </p>

            <h3>What happens before treatment</h3>
            <p>
              Dr. Jordan reviews the history, examines the area, and checks for
              findings that should be handled by a medical clinician, imaging
              center, or rehabilitation provider. An appointment does not
              automatically lead to an adjustment.
            </p>
            <p>
              When chiropractic care does fit, he explains the technique, what
              improvement will be measured, and when the plan should be changed
              or stopped. Imaging is recommended when it can change the decision,
              not as a routine requirement for every new patient.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <SectionHeading title="Visit Dr. Jordan at 214 John Street"
          description="See the entrance and parking area, check office hours or get directions from your town." />
        <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          <BookingButton placement="page-header" />
          <LinkButton href="/locations/lake-city" variant="outline">See the Lake City office</LinkButton>
          <LinkButton href="/areas-we-serve" variant="quiet">Directions from nearby towns</LinkButton>
        </div>
      </Section>

      <JsonLd id="ld-doctor" data={doctorSchema()} />
      <JsonLd
        id="ld-about-breadcrumb"
        data={breadcrumbSchema([
          { name: 'Home', url: `${siteConfig.url}/` },
          { name: 'About', url: `${siteConfig.url}/about` },
        ])}
      />
    </>
  );
}
