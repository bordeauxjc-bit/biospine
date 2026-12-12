import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbSchema } from '@/components/seo/schemas';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = buildMetadata({
  title: 'Chiropractic Services & DOT Exams in Lake City, SC',
  description:
    'Explore chiropractic care, Class IV laser therapy, shockwave therapy, injury care, and DOT physicals at BioSpine in Lake City, SC.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Chiropractic services and DOT physicals in Lake City"
        description="Compare visits with Dr. Jordan at 214 John Street. If you’re coming in for pain, you can book an exam before deciding on a treatment."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services' }]}
        booking
      />

      <Section as="div">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <aside>
            <h2>Choosing a visit</h2>
            <p className="mt-4 text-lg text-slate-700">
              Start with <Link className="underline underline-offset-4" href="/conditions">where it hurts</Link> or
              read <Link className="underline underline-offset-4" href="/new-patients">what to expect at your first exam</Link>.
            </p>
            <p className="mt-4 text-lg text-slate-700">
              Commercial drivers can go straight to the <Link className="underline underline-offset-4" href="/services/dot-physicals#dot-paperwork">DOT forms and checklist</Link>.
            </p>
          </aside>
          <ul className="divide-y divide-brand-ink/15 border-y border-brand-ink/15">
            {siteConfig.services.map((service) => (
              <li id={service.slug} key={service.slug}>
                <Link className="group block py-5 sm:py-6" href={service.href}>
                  <h2 className="flex items-center justify-between gap-4 text-2xl text-brand-green-dark group-hover:underline">
                    {service.name}
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden />
                  </h2>
                  <p className="mt-2 max-w-prose text-slate-700">{service.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <JsonLd id="ld-services-breadcrumb" data={breadcrumbSchema([
        { name: 'Home', url: `${siteConfig.url}/` },
        { name: 'Services', url: `${siteConfig.url}/services` },
      ])} />
    </>
  );
}
