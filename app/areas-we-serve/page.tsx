import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { LinkButton } from '@/components/ui/Button';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbSchema } from '@/components/seo/schemas';
import { buildMetadata } from '@/lib/seo';
import { directionsUrl, siteConfig } from '@/lib/site-config';

export const metadata: Metadata = buildMetadata({
  title: 'Directions to Lake City from Florence & Kingstree, SC',
  description: 'Drive to BioSpine at 214 John St, Lake City, SC. Get directions from nearby Pee Dee towns and prepare for a chiropractic visit or DOT physical.',
  path: '/areas-we-serve',
});

const towns = siteConfig.areaServed.filter((town) => town !== 'Lake City, SC');

export default function AreasWeServePage() {
  return (
    <>
      <PageHeader
        title="Directions to BioSpine from the Pee Dee"
        description="All appointments are at 214 John Street in Lake City, South Carolina. Look for the BioSpine logo on the glass door of the brick building."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Lake City office', href: '/locations/lake-city' },
          { label: 'Directions', href: '/areas-we-serve' },
        ]}
      >
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href={directionsUrl()} external>Directions from my location</LinkButton>
          <LinkButton href="/locations/lake-city" variant="outline">See hours and parking</LinkButton>
        </div>
      </PageHeader>

      <Section>
        <div className="grid items-start gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div className="prose-biospine">
            <h2 className="!mt-0">Driving to Lake City</h2>
            <p>US 52 connects Lake City with Florence to the north and Kingstree to the south. US 378 and SC 341 also lead into town.</p>
            <p>Choose a starting town to preview the drive in Google Maps. Replace the town with your own starting address for door-to-door directions.</p>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {towns.map((town) => (
              <li key={town} className="border-t border-brand-ink/20">
                <a href={directionsUrl(town)} target="_blank" rel="noopener noreferrer"
                  aria-label={`Directions from ${town} to BioSpine in Lake City on Google Maps`}
                  className="flex items-center justify-between gap-3 py-4 font-display text-xl text-brand-green-dark hover:underline">
                  From {town}<ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section tone="cream">
        <div className="grid gap-7 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <h2>Before you make the trip</h2>
          <div className="prose-biospine">
            <p><strong>First chiropractic visit.</strong> Plan for 45–60 minutes in the office. Check <Link href="/new-patients">what to bring</Link> and <Link href="/insurance-and-costs">how to confirm your costs</Link> before leaving home.</p>
            <p><strong>Commercial drivers.</strong> Check the <Link href="/services/dot-physicals#dot-paperwork">DOT exam forms</Link> ahead of time. Some require a signature from another clinician. If you’re coming in a commercial vehicle, call <a href={`tel:${siteConfig.phoneE164}`}>{siteConfig.phone}</a> about parking before you drive in.</p>
            <Link href="/contact">Book a Lake City appointment</Link>
          </div>
        </div>
      </Section>
      <JsonLd id="ld-areas-breadcrumb" data={breadcrumbSchema([
        { name: 'Home', url: `${siteConfig.url}/` },
        { name: 'Lake City office', url: `${siteConfig.url}/locations/lake-city` },
        { name: 'Directions', url: `${siteConfig.url}/areas-we-serve` },
      ])} />
    </>
  );
}
