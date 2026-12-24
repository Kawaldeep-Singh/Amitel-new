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

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <>
    <Header />
    <main id="main">
      <BlogArticle post={post} />
    </main>
    <Footer />
  </>;
}
