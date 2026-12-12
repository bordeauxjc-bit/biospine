import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Section } from '@/components/ui/Section';
import { LinkButton } from '@/components/ui/Button';
import { BookingButton } from '@/components/BookingButton';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  articleSchema,
  breadcrumbSchema,
} from '@/components/seo/schemas';
import { mdxComponents } from '@/components/blog/MDXComponents';
import { buildMetadata } from '@/lib/seo';
import { getAllSlugs, getPostBySlug, getAllPosts } from '@/lib/blog';
import { siteConfig } from '@/lib/site-config';

type Params = { slug: string };

/**
 * Only the slugs returned by generateStaticParams exist. Anything else is a
 * static 404 served from the CDN instead of a function invocation.
 *
 * Safe because getAllSlugs() reads content/blog off the filesystem at build
 * time: there is no CMS, database or runtime fetch behind this route, so every
 * valid slug is known at build. Without this, each unique junk URL a scanner
 * probes under /blog/ renders on compute and returns notFound() -- a paid
 * invocation plus origin transfer for a 404 that can never be cached away.
 *
 * Tradeoff: publishing a new post requires a deploy. Already true, since the
 * posts live in this repo.
 */
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Params[]> {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: 'Post not found',
      description: 'The article you are looking for could not be found.',
      path: `/blog/${slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: post.title,
    description: post.description,
    article: { date: post.date, updated: post.updated },
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const postTags = new Set(post.tags ?? []);
  const isDriver = postTags.has('DOT Physicals');
  const isSchool = postTags.has('School Physicals') || postTags.has('Sports Physicals');
  postTags.delete('Lake City');
  const relatedPosts = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((candidate) => ({
      post: candidate,
      sharedTags: (candidate.tags ?? []).filter((tag) => postTags.has(tag)).length,
    }))
    .filter(({ sharedTags }) => sharedTags > 0)
    .sort((a, b) => {
      if (b.sharedTags !== a.sharedTags) return b.sharedTags - a.sharedTags;
      return new Date(b.post.date).getTime() - new Date(a.post.date).getTime();
    })
    .slice(0, 2)
    .map(({ post: relatedPost }) => relatedPost);

  return (
    <>
      <article>
        <header className="border-b border-brand-ink/10 bg-brand-cream">
          <div className="container max-w-3xl py-8 sm:py-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-green-dark hover:text-brand-ink mb-5"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              All patient guides
            </Link>

            <h1 className="text-balance !text-[clamp(2rem,5vw,3.5rem)]">{post.title}</h1>
            <p className="mt-4 text-lg sm:text-xl leading-relaxed text-slate-600 text-pretty">
              {post.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-green" aria-hidden />
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    timeZone: 'UTC',
                  })}
                </time>
              </span>
              {post.updated && (
                <span>
                  Updated{' '}
                  <time dateTime={post.updated}>
                    {new Date(post.updated).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </time>
                </span>
              )}
              {post.readingTime && (
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-brand-green" aria-hidden />
                  {post.readingTime}
                </span>
              )}
              <span>
                By{' '}
                <Link
                  href={post.author === siteConfig.name ? '/' : '/about'}
                  className="underline decoration-brand-green/35 underline-offset-4 hover:text-brand-green-dark"
                >
                  {post.author ?? siteConfig.doctor.name}
                </Link>
              </span>
            </div>
            {isDriver && (
              <nav aria-label="Driver appointments" className="mt-4 flex flex-wrap gap-x-6 font-medium text-brand-green-dark underline underline-offset-4">
                <Link className="py-3" href="/services/dot-physicals">Book a Lake City DOT exam</Link>
                <Link className="py-3" href="/services/dot-physicals#dot-paperwork">Get DOT forms</Link>
              </nav>
            )}
          </div>
        </header>

        <div className="container max-w-3xl py-9 sm:py-12">
          <div className="mdx-content">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>
        </div>
      </article>

      <Section tone="ink">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="!text-white">
            {isDriver ? 'Book a DOT physical in Lake City' :
              isSchool ? 'Does your athlete have an injury?' : 'See Dr. Jordan in Lake City'}
          </h2>
          <p className="mt-4 text-lg text-slate-200">
            {isSchool
              ? 'BioSpine evaluates sports injuries. For a participation physical, ask your school which providers can sign its form.'
              : isDriver
                ? 'Choose the DOT physical exam on Zocdoc or call about your paperwork before coming to 214 John Street.'
                : 'Choose an appointment at 214 John Street or call the office if you’re unsure which visit to book.'}
          </p>
          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            {isSchool ? (
              <LinkButton href="/services/sports-injury-care" size="lg">Explore sports injury care</LinkButton>
            ) : (
              <BookingButton placement="blog" size="lg" />
            )}
            <LinkButton
              href={`tel:${siteConfig.phoneE164}`}
              variant="outline"
              size="lg"
              className="!border-white !text-white hover:!bg-white hover:!text-brand-ink"
            >
              Call {siteConfig.phone}
            </LinkButton>
          </div>
        </div>
      </Section>

      {relatedPosts.length > 0 && (
        <Section tone="white">
          <h2 className="mb-10">More articles</h2>
          <ul
            role="list"
            className="grid md:grid-cols-2 gap-6 sm:gap-8"
          >
            {relatedPosts.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group block border-t border-brand-ink/15 pt-6 transition-colors hover:border-brand-green"
                >
                  <h3 className="font-serif text-xl font-semibold text-brand-ink group-hover:text-brand-green-dark transition-colors">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-slate-600 line-clamp-2">
                    {p.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <JsonLd
        id="ld-article"
        data={articleSchema({
          title: post.title,
          description: post.description,
          slug: post.slug,
          date: post.date,
          updated: post.updated,
          author: post.author,
        })}
      />
      <JsonLd
        id="ld-post-breadcrumb"
        data={breadcrumbSchema([
          { name: 'Home', url: `${siteConfig.url}/` },
          { name: 'Blog', url: `${siteConfig.url}/blog` },
          { name: post.title, url: `${siteConfig.url}/blog/${post.slug}` },
        ])}
      />
    </>
  );
}
