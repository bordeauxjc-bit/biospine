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
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const postTags = new Set(post.tags ?? []);
  const relatedPosts = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((candidate) => ({
      post: candidate,
      sharedTags: (candidate.tags ?? []).filter((tag) => postTags.has(tag)).length,
    }))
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
          <div className="container max-w-3xl py-16 sm:py-20 lg:py-24">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-green-dark hover:text-brand-ink mb-8"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              Back to blog
            </Link>

            {post.tags && post.tags.length > 0 && (
              <div className="mb-5 flex flex-wrap gap-x-3 gap-y-1.5">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="label"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <h1 className="text-balance">{post.title}</h1>
            <p className="mt-5 text-xl leading-relaxed text-slate-600 text-pretty">
              {post.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-slate-600">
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
            <div className="mt-6">
              <BookingButton placement="blog" />
              <p className="mt-3 text-sm text-slate-600">
                View appointment times with Dr. Jordan at the Lake City office.
              </p>
            </div>
          </div>
        </header>

        <div className="container max-w-3xl py-16 sm:py-20">
          <div className="mdx-content">
            <MDXRemote source={post.content} components={mdxComponents} />
          </div>
        </div>
      </article>

      <Section tone="ink">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-green-light mb-3">
            Still have questions?
          </p>
          <h2 className="!text-white">Ready to discuss your symptoms?</h2>
          <p className="mt-4 text-lg text-slate-300">
            Book a visit with Dr. Jordan at 214 John Street in Lake City,
            or call with questions about the right appointment.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <BookingButton placement="blog" size="lg" />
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
