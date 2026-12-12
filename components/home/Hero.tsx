import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin, Phone, Star } from 'lucide-react';
import { BookingButton } from '@/components/BookingButton';
import { LinkButton } from '@/components/ui/Button';
import { reviewSources } from '@/lib/reviews';
import { siteConfig } from '@/lib/site-config';

export function Hero() {
  const { google } = reviewSources;
  return (
    <section className="bg-white" aria-labelledby="hero-heading">
      <div className="container grid items-center gap-7 pb-8 pt-9 sm:gap-10 md:grid-cols-[1.14fr_1fr] md:py-12 lg:gap-16">
        <div>
          <Link href="/locations/lake-city" className="inline-flex items-center gap-2 font-medium text-brand-green-dark hover:underline">
            <MapPin className="h-[1.125rem] w-[1.125rem] shrink-0" aria-hidden />
            214 John Street, Lake City, SC
          </Link>
          <h1 id="hero-heading" className="mt-5 text-[clamp(2.38rem,10.5vw,3.5rem)] font-medium leading-[1.03] tracking-[-0.033em] md:text-[clamp(2.6rem,5.55vw,4.4rem)]">
            Chiropractic care{' '}<span className="block">in Lake City, SC</span>
          </h1>
          <p className="mt-4 max-w-[29rem] text-lg leading-relaxed text-slate-700 lg:text-xl">
            Dr. Chucky Jordan sees patients for back and neck pain, headaches and injuries.
            He also performs <Link href="/services/dot-physicals" className="font-medium text-brand-green-dark underline underline-offset-4">DOT physicals</Link> for commercial drivers.
          </p>
          <div className="mt-6 flex flex-col gap-3 min-[465px]:flex-row min-[465px]:flex-wrap lg:mt-8">
            <BookingButton placement="hero" size="lg" className="!px-5">
              Book on Zocdoc <ArrowUpRight className="h-5 w-5" aria-hidden />
            </BookingButton>
            <LinkButton href={`tel:${siteConfig.phoneE164}`} size="lg" variant="outline" className="!px-5">
              <Phone className="h-4 w-4" aria-hidden /> Call {siteConfig.phone}
            </LinkButton>
          </div>
          <Link href="/reviews" className="mt-4 inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-slate-700 hover:underline lg:mt-6">
            <span className="inline-flex gap-0.5" aria-hidden>
              {Array.from({length: 5}, (_, i) => <Star key={i} className="h-4 w-4 fill-brand-gold text-brand-gold" />)}
            </span>
            {google.rating} from {google.count} Google reviews
          </Link>
        </div>
        <figure className="relative aspect-[1.04] overflow-hidden rounded-lg bg-brand-sand md:aspect-[4/5] lg:aspect-[1.04]">
          <Image
            src="/images/office/chiropractic-adjustment-at-biospine.webp"
            alt="Dr. Chucky Jordan adjusting a patient at BioSpine in Lake City"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1240px) 44vw, 532px"
            className="object-cover object-[center_28%]"
          />
        </figure>
      </div>
    </section>
  );
}
