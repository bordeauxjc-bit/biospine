import type { Metadata } from 'next';
import Link from 'next/link';
import { BookingButton } from '@/components/BookingButton';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbSchema } from '@/components/seo/schemas';
import { LinkButton } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = buildMetadata({
  title: 'Chiropractic Costs & Medicare in Lake City, SC',
  description: `BioSpine accepts Medicare. Call ${siteConfig.phone} about your first chiropractic visit, a self-pay estimate or the DOT physical fee at 214 John St in Lake City.`,
  path: '/insurance-and-costs',
});

export default function CostsPage() {
  return (
    <>
      <PageHeader
        title="Chiropractic fees and insurance in Lake City"
        description="BioSpine accepts Medicare. For a price before you book, call the John Street office and tell us which visit you need and whether you plan to use insurance."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'New patients', href: '/new-patients' },
          { label: 'Insurance and fees', href: '/insurance-and-costs' },
        ]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <LinkButton href={`tel:${siteConfig.phoneE164}`}>Call {siteConfig.phone} for fees</LinkButton>
          <LinkButton href="/locations/lake-city" variant="quiet">Check office hours</LinkButton>
        </div>
      </PageHeader>
      <Section>
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <h2>What to ask when you call</h2>
            <p className="mt-4 max-w-md text-lg text-slate-700">
              If you’re paying out of pocket, ask for an estimate in writing. Keep insurance numbers and medical records out of the website contact form.
            </p>
          </div>
          <dl className="space-y-6">
            {[
              ['First chiropractic appointment', '/new-patients', 'Ask for the cost of the initial exam and what an adjustment would add if you and Dr. Jordan decide to start treatment that day.'],
              ['Follow-up adjustment', '/services/chiropractic-adjustments', 'Ask what a return visit costs and whether a new injury would require a separate exam.'],
              ['Focused shockwave therapy', '/services/shockwave-therapy', 'Ask about the evaluation fee and the price per session. If several sessions are recommended, ask for the estimated total.'],
              ['Class IV laser therapy', '/services/class-iv-laser-therapy', 'Ask whether laser treatment is billed separately when it’s part of a chiropractic visit.'],
              ['DOT physical', '/services/dot-physicals', 'Ask for the current exam fee and what it includes. If your employer is paying, check whether you need a written authorization before you come in.'],
            ].map(([name, href, question]) => (
              <div key={href} className="border-t border-brand-ink/20 pt-4">
                <dt className="font-display text-2xl"><Link href={href} className="underline decoration-brand-green/30 underline-offset-4">{name}</Link></dt>
                <dd className="mt-2 leading-relaxed text-slate-700">{question}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section tone="cream">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="prose-biospine">
            <h2 className="!mt-0">What does Medicare cover?</h2>
            <p>Original Medicare Part B limits chiropractic coverage to qualifying spinal adjustments to correct a subluxation. Other services a chiropractor provides or orders may be your responsibility. Ask about the exam fee and any separate treatments before you agree to them.</p>
            <a href="https://www.medicare.gov/coverage/chiropractic-services" target="_blank" rel="noopener noreferrer">Read Medicare’s chiropractic coverage rules</a>
          </div>
          <div className="prose-biospine">
            <h2 className="!mt-0">Checking another plan</h2>
            <p>Call the member services number on your card. Ask whether {siteConfig.doctor.name} at {siteConfig.address.full} is in network for your specific plan. His provider number (NPI) is {siteConfig.doctor.npi}.</p>
            <p>Ask about referrals, authorization, your remaining deductible, copays and limits on visits. For Medicare Advantage, check these details with your plan directly.</p>
          </div>
        </div>
      </Section>
      <Section>
        <div className="flex flex-wrap items-center justify-between gap-5">
          <h2>Book a visit with Dr. Jordan</h2>
          <BookingButton placement="new-patients" size="lg" />
        </div>
      </Section>
      <JsonLd id="ld-costs-breadcrumb" data={breadcrumbSchema([
        { name: 'Home', url: `${siteConfig.url}/` },
        { name: 'New patients', url: `${siteConfig.url}/new-patients` },
        { name: 'Insurance and fees', url: `${siteConfig.url}/insurance-and-costs` },
      ])} />
    </>
  );
}
