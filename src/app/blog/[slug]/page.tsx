import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog/BlogSections";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { blogHref, blogPosts } from "@/data/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return blogPosts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Amitel`,
    description: post.excerpt,
    alternates: { canonical: blogHref(post.slug) },
    openGraph: { title: post.title, description: post.excerpt, type: "article", images: [{ url: post.image, width: post.width, height: post.height, alt: post.alt }] },
  };
}

async function Article({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <BlogArticle post={post} />;
}

/* params is read inside Suspense, as Cache Components asks for; the three known posts are still prerendered. */
export default function BlogPostPage({ params }: Props) {
  return <>
    <Header />
    <main id="main">
      <Suspense fallback={<div className="min-h-screen bg-amitel-ink" />}>
        <Article params={params} />
      </Suspense>
    </main>
    <Footer variant="v1" />
  </>;
}
