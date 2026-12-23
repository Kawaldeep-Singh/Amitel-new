import type { Metadata } from "next";
import { pageMetadata, seo } from "@/data/seo";
import { BlogHero, BlogList } from "@/components/blog/BlogSections";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { routes } from "@/lib/routes";

export const metadata: Metadata = pageMetadata(seo.blog, routes.blog);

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
