import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { OfficeGallery } from '@/components/home/OfficeGallery';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbSchema, locationPageSchema } from '@/components/seo/schemas';
import { LinkButton } from '@/components/ui/Button';
import { BookingButton } from '@/components/BookingButton';
import { Section } from '@/components/ui/Section';
import { buildMetadata } from '@/lib/seo';
import { directionsUrl, formatHours, mapEmbedUrl, siteConfig } from '@/lib/site-config';

export const metadata: Metadata = buildMetadata({
  title: 'Lake City Office Hours & Directions to 214 John St',
  description: `Find Dr. Chucky Jordan at ${siteConfig.address.full}. Get directions, check office hours and see the entrance and accessible parking information.`,
  path: '/locations/lake-city',
});

export default function LakeCityLocationPage() {
  return (
    <>
      <Section as="div">
        <div className="grid items-start gap-8 md:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-600">
              <Link href="/" className="underline underline-offset-4">Home</Link> / Lake City office
            </nav>
            <h1 className="text-balance">Lake City office hours and directions</h1>
            <address className="mt-4 text-lg not-italic">{siteConfig.address.full}</address>
            <p className="mt-3 max-w-lg text-lg text-slate-700">
              Look for the BioSpine logo on the glass door. The parking area, entrance and restroom are wheelchair accessible.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <LinkButton href={directionsUrl()} external>Get directions</LinkButton>
              <LinkButton href={`tel:${siteConfig.phoneE164}`} variant="outline">Call {siteConfig.phone}</LinkButton>
            </div>
            <h2 className="mt-9 !text-2xl">Office hours</h2>
            <p className="mt-2 text-slate-700">Please call to confirm your appointment time before you travel.</p>
            <dl className="mt-3 max-w-lg">
              {formatHours().map((entry) => (
                <div key={entry.day} className="flex justify-between gap-3 border-t border-brand-ink/15 py-2">
                  <dt>{entry.day}</dt>
                  <dd className="text-right tabular-nums text-slate-700">{entry.display}</dd>
                </div>
              ))}
            </dl>
            <Link href="/areas-we-serve" className="mt-3 inline-flex min-h-11 items-center text-brand-green-dark underline underline-offset-4">
              Routes from Florence, Kingstree and nearby towns
            </Link>
          </div>
          <div>
            <Image src="/images/office/front-door.jpg" alt="BioSpine’s glass entrance at 214 John Street in Lake City"
              width={900} height={1200} priority sizes="(max-width: 767px) 100vw, 490px"
              className="aspect-[4/5] w-full rounded-lg object-cover" />
          </div>
        </div>
      </Section>
      <Section tone="cream">
        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <iframe
            src={mapEmbedUrl()} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            title={`Map to ${siteConfig.name}`} className="aspect-[16/11] w-full rounded border-0" allowFullScreen
          />
          <div className="prose-biospine">
            <h2 className="!mt-0">Appointments at 214 John Street</h2>
            <p><Link href="/about">Dr. Chucky Jordan</Link> sees patients for <Link href="/services/back-neck-pain">back and neck pain</Link>, injuries and other <Link href="/conditions">joint and muscle concerns</Link>. Find out <Link href="/new-patients">what to bring for your first visit</Link>.</p>
            <p>Coming for a <Link href="/services/dot-physicals">DOT physical</Link>? Check the <Link href="/services/dot-physicals#dot-paperwork">driver forms</Link> before you leave.</p>
            <div className="flex flex-wrap gap-4">
              <BookingButton placement="location" className="!text-white !no-underline" />
              <LinkButton href="/insurance-and-costs" variant="quiet">Insurance and fees</LinkButton>
            </div>
          </div>
        </div>
      </Section>
      <OfficeGallery interiorOnly />
      <JsonLd id="ld-lake-city-page" data={locationPageSchema()} />
      <JsonLd id="ld-lake-city-breadcrumb" data={breadcrumbSchema([
        { name: 'Home', url: `${siteConfig.url}/` },
        { name: 'Lake City office', url: `${siteConfig.url}/locations/lake-city` },
      ])} />
    </>
  );
}
