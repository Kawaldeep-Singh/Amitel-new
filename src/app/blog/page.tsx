import type { Metadata } from "next";
import { BlogHero, BlogList } from "@/components/blog/BlogSections";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { blogPage, blogPosts } from "@/data/blog";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: `${blogPage.label} | Amitel`,
  description: blogPosts[0].excerpt,
  alternates: { canonical: routes.blog },
};

export default function BlogPage() {
  return <>
    <Header />
    <main id="main">
      <BlogHero />
      <BlogList />
    </main>
    <Footer variant="v1" />
  </>;
}
