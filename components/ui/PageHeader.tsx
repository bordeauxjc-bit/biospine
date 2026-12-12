import Link from 'next/link';
import type { ReactNode } from 'react';
import { CalendarDays, Phone } from 'lucide-react';
import { BookingButton } from '@/components/BookingButton';
import { LinkButton } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { siteConfig } from '@/lib/site-config';

type Crumb = {
  label: string;
  href: string;
};

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  booking?: boolean;
  children?: ReactNode;
};

/**
 * Inner-page masthead. Light and typographic rather than a dark gradient
 * slab, so it reads as the top of a document instead of a hero banner.
 */
export function PageHeader({ eyebrow, title, description, crumbs, booking = false, children }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-brand-ink/10 bg-brand-cream">
      <div className="container relative py-9 sm:py-12 lg:py-16">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
              {crumbs.map((crumb, idx) => (
                <li key={crumb.href} className="flex items-center gap-2.5">
                  {idx > 0 && (
                    <span aria-hidden className="text-slate-300">
                      /
                    </span>
                  )}
                  {idx === crumbs.length - 1 ? (
                    <span className="text-slate-600">{crumb.label}</span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="hover:text-brand-green-dark transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && !crumbs?.length && (
          <SectionLabel className="mb-5">{eyebrow}</SectionLabel>
        )}

        <h1 className="max-w-3xl text-balance">{title}</h1>

        {description && (
          <p className="mt-4 max-w-2xl text-lg sm:text-xl text-slate-600 text-pretty leading-relaxed">
            {description}
          </p>
        )}
        {booking && (
          <div className="mt-7">
            <div className="flex flex-col gap-3 sm:flex-row">
              <BookingButton placement="page-header" size="lg">
                <CalendarDays className="h-4 w-4" aria-hidden /> Book on Zocdoc
              </BookingButton>
              <LinkButton href={`tel:${siteConfig.phoneE164}`} variant="outline" size="lg">
                <Phone className="h-4 w-4" aria-hidden /> Call {siteConfig.phone}
              </LinkButton>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-base text-slate-700">
              <Link href="/locations/lake-city" className="underline underline-offset-4">
                {siteConfig.address.full}
              </Link>
              <Link href="/insurance-and-costs" className="whitespace-nowrap underline underline-offset-4 sm:border-l sm:border-slate-400 sm:pl-3">
                Insurance &amp; fees
              </Link>
            </p>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
