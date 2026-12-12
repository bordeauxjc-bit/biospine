import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const links = [
  ['/new-patients', 'Your first visit'],
  ['/insurance-and-costs', 'Insurance & fees'],
  ['/services/dot-physicals#dot-paperwork', 'DOT forms'],
  ['/locations/lake-city', 'Hours & directions'],
];

export function TrustBar() {
  return (
    <nav aria-label="Plan your visit" className="bg-brand-ink text-white">
      <div className="container grid grid-cols-2 gap-x-5 py-2 sm:gap-x-8 md:grid-cols-4 md:py-4">
        {links.map(([href, label]) => (
          <Link key={href} href={href}
            className="group flex min-h-14 items-center justify-between gap-1 border-white/20 py-2 text-[0.94rem] font-medium hover:underline max-md:[&:nth-child(-n+2)]:border-b sm:text-lg md:border-l md:pl-5 md:first:border-0 md:first:pl-0 lg:pl-8">
            {label} <ArrowRight aria-hidden className="h-4 w-4 shrink-0 text-brand-leaf transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </nav>
  );
}
