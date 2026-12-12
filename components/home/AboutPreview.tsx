import Image from 'next/image';
import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { publishedReviews } from '@/lib/reviews';
import { siteConfig } from '@/lib/site-config';

export function AboutPreview() {
  const review = publishedReviews.find((entry) => entry.platform === 'Google');
  return (
    <Section tone="cream">
      <div className="grid items-center gap-8 md:grid-cols-[2fr_3fr] lg:gap-20">
        <Image
          src="/images/dr-jordan.jpg"
          alt="Dr. Chucky S. Jordan, Lake City chiropractor"
          width={1900}
          height={1900}
          className="w-full max-w-md rounded-lg"
          sizes="(max-width: 767px) calc(100vw - 40px), 448px"
          fetchPriority="low"
        />
        <div>
          <h2>{siteConfig.doctor.name}, D.C.</h2>
          <p className="mt-4 max-w-xl text-lg text-slate-700">
            Raised in Mullins, Dr. Jordan served in the U.S. Army before becoming a chiropractor.
            He opened BioSpine in Lake City in {siteConfig.doctor.bioSpineOpeningYear} and is
            a certified medical examiner for commercial drivers.
          </p>
          <Link href="/about" className="mt-3 inline-flex min-h-11 items-center font-medium text-brand-green-dark underline underline-offset-4">
            Read about Dr. Jordan’s training
          </Link>
          {review && (
            <figure className="mt-5 max-w-xl border-t border-brand-ink/20 pt-6">
              <blockquote className="font-display text-2xl leading-snug text-brand-ink lg:text-[1.7rem]">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-2 text-slate-600">
                {review.author} · <Link href="/reviews" className="underline underline-offset-4">{review.detail}</Link>
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </Section>
  );
}
