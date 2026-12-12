import Image from 'next/image';
import { Section, SectionHeading } from '@/components/ui/Section';
import { LinkButton } from '@/components/ui/Button';
import { siteConfig } from '@/lib/site-config';

type Photo = {
  src: string;
  alt: string;
  caption: string;
};

const photos: Photo[] = [
  {
    src: '/images/office/front-door.jpg',
    alt: `Front entrance of ${siteConfig.name} at ${siteConfig.address.full}, with the logo on the glass door and an open sign`,
    caption: 'The door on John Street',
  },
  {
    src: '/images/office/waiting-room.jpg',
    alt: `Waiting room at ${siteConfig.name} with armchairs, a coffee table, and a water cooler`,
    caption: 'The waiting room',
  },
  {
    src: '/images/office/front-desk.jpg',
    alt: `Reception desk and check-in area at ${siteConfig.name} in Lake City, SC`,
    caption: 'Check in at the front desk',
  },
  {
    src: '/images/office/treatment-floor.jpg',
    alt: `Open treatment floor at ${siteConfig.name} with adjustment tables, massage chairs, and rehabilitation equipment`,
    caption: 'The open treatment floor',
  },
];

export function OfficeGallery({ interiorOnly = false }: { interiorOnly?: boolean }) {
  return (
    <Section tone="white">
      <SectionHeading
        title="Inside the John Street office"
      />

      <ul
        role="list"
        className={`grid gap-5 ${interiorOnly ? 'sm:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4'}`}
      >
        {photos.slice(interiorOnly ? 1 : 0).map((photo) => (
          <li key={photo.src}>
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-brand-sand ring-1 ring-brand-ink/10">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={interiorOnly ? '(max-width: 639px) 100vw, (max-width: 1240px) 33vw, 390px' : '(max-width: 1024px) 50vw, 23vw'}
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 border-t border-brand-ink/12 pt-2.5 text-sm text-slate-600">
                {photo.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="mt-12">
        <LinkButton href="/contact" variant="secondary">
          Contact the office
        </LinkButton>
      </div>
    </Section>
  );
}
