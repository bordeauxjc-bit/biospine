import type { Metadata } from 'next';
import { PageHeader } from '@/components/ui/PageHeader';
import { Section } from '@/components/ui/Section';
import Link from 'next/link';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbSchema } from '@/components/seo/schemas';
import { buildMetadata } from '@/lib/seo';
import { getAllPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = buildMetadata({
  title: 'Chiropractic & DOT Guides for Lake City, SC',
  description:
    'Practical Lake City guides for DOT physicals, South Carolina CDL medical certification, school sports forms, injuries, pain, and chiropractic visits.',
  path: '/blog',
});

export default function BlogIndexPage() {
  const groups = [
    { label: 'DOT exams and medical cards', id: 'drivers' },
    { label: 'Pain and chiropractic care', id: 'care' },
    { label: 'Sports injuries and school forms', id: 'sports' },
  ];
  const posts = getAllPosts().map((post) => ({
    ...post,
    group: post.tags?.includes('DOT Physicals') ? 'drivers'
      : post.tags?.some((tag) => tag.startsWith('Sports')) ? 'sports' : 'care',
  }));

  return (
    <>
      <PageHeader
        title="Patient and driver guides"
        description="Find the forms you need, check what to bring or read about a symptom before your Lake City visit."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
        ]}
      >
        <nav className="mt-4 flex flex-wrap gap-x-6" aria-label="Guide topics">
          {groups.map(({ label, id }) => (
            <a key={id} href={`#${id}`} className="py-3 font-medium text-brand-green-dark underline underline-offset-4">{label}</a>
          ))}
        </nav>
      </PageHeader>

      <Section as="div" containerClassName="space-y-14">
        {groups.map(({ label, id }) => (
          <section key={id} id={id} className="grid items-start gap-5 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2>{label}</h2>
            <ul className="divide-y divide-brand-ink/15 border-y border-brand-ink/15">
              {posts.filter((p) => p.group === id).map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="group block py-5">
                    <h3 className="font-display text-xl text-brand-green-dark group-hover:underline sm:text-2xl">{post.title}</h3>
                    <p className="mt-2 text-slate-700">{post.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </Section>

      <JsonLd
        id="ld-blog-breadcrumb"
        data={breadcrumbSchema([
          { name: 'Home', url: `${siteConfig.url}/` },
          { name: 'Blog', url: `${siteConfig.url}/blog` },
        ])}
      />
    </>
  );
}
