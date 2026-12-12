import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Section } from '@/components/ui/Section';
import { siteConfig } from '@/lib/site-config';

export function ServicesGrid() {
  return (
    <Section id="services">
      <div className="grid items-start gap-7 lg:grid-cols-[1fr_1.75fr] lg:gap-16">
        <div>
          <h2>What brings you in?</h2>
          <p className="mt-4 max-w-md text-lg text-slate-700">
            If you’re unsure which visit to book, start with the symptom.
            Dr. Jordan will examine the area and explain your options before treatment.
          </p>
          <Link href="/conditions" className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-brand-green-dark underline underline-offset-4">
            Browse symptoms and conditions
          </Link>
        </div>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {siteConfig.services.map((service) => (
            <li key={service.href} className="border-t border-brand-ink/20">
              <Link href={service.href} className="group flex min-h-16 items-center justify-between gap-2 py-3 font-display text-xl text-brand-ink hover:underline">
                {service.name}
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-green transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </li>
          ))}
          <li className="border-t border-brand-ink/20">
            <Link href="/services" className="flex min-h-16 items-center justify-between gap-2 py-3 font-medium text-brand-green-dark hover:underline">
              Compare all services <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </li>
        </ul>
      </div>
    </Section>
  );
}
