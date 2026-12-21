import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/legal/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { blogHref, blogPage, blogPosts, type BlogBlock, type BlogPost } from "@/data/blog";
import { routes } from "@/lib/routes";

const num = (index: number) => String(index + 1).padStart(2, "0");

export function BlogHero() {
  return <PageHero page={blogPage} />;
}

function ReadMore() {
  return <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amitel-red">
    {blogPage.readMore}
    <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-full bg-amitel-red/10 transition-colors group-hover:bg-amitel-red group-hover:text-white"><ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" /></span>
  </span>;
}

/** The first post as a wide feature, the rest as cards under it. */
export function BlogList() {
  const [first, ...rest] = blogPosts;
  return <section className="bg-amitel-bg section-gap">
    <Container>
      <Reveal>
        <Link href={blogHref(first.slug)} className="group grid overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:border-amitel-red/40 hover:shadow-[0_30px_70px_-40px_rgba(7,13,24,.5)] lg:grid-cols-2">
          <span className="relative block aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[26rem]">
            <Image src={first.image} alt={first.alt} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </span>
          <span className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
            <span aria-hidden="true" className="font-display text-sm font-bold tabular-nums text-amitel-red">{num(0)}</span>
            <h2 className="t-h3 mt-3">{first.title}</h2>
            <span className="t-body mt-4 block text-slate-600">{first.excerpt}</span>
            <ReadMore />
          </span>
        </Link>
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:mt-8 lg:gap-8">
        {rest.map((post, index) => <Reveal key={post.slug} delay={index * 0.08} className="h-full">
          <Link href={blogHref(post.slug)} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-amitel-red/40 hover:shadow-[0_30px_70px_-40px_rgba(7,13,24,.5)]">
            <span className="relative block aspect-[16/9] overflow-hidden">
              <Image src={post.image} alt={post.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </span>
            <span className="flex flex-1 flex-col p-6 sm:p-8">
              <span aria-hidden="true" className="font-display text-sm font-bold tabular-nums text-amitel-red">{num(index + 1)}</span>
              <h2 className="t-h4 mt-3">{post.title}</h2>
              <span className="t-body mt-3 line-clamp-3 text-slate-600">{post.excerpt}</span>
              <span className="mt-auto block"><ReadMore /></span>
            </span>
          </Link>
        </Reveal>)}
      </div>
    </Container>
  </section>;
}

/* ---------- Article page ---------- */

function Block({ block }: { block: BlogBlock }) {
  if (block.type === "h2") return <h2 className="t-h3 mt-11 first:mt-0">{block.text}</h2>;
  if (block.type === "p") return <p className="t-lead mt-5 text-slate-600 first:mt-0">{block.text}</p>;
  if (block.ordered) return <ol className="mt-6 grid gap-3">
    {block.items.map(({ lead, text }, index) => <li key={lead} className="flex gap-4 rounded-2xl border border-slate-200 bg-amitel-bg p-4 sm:p-5">
      <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-amitel-red font-display text-sm font-bold tabular-nums text-white">{index + 1}</span>
      <span className="t-body text-slate-600"><strong className="font-semibold text-amitel-ink">{lead}:</strong> {text}</span>
    </li>)}
  </ol>;
  return <ul className="mt-6 grid gap-4 border-l-2 border-amitel-red/25 pl-5 sm:pl-6">
    {block.items.map(({ lead, text }) => <li key={lead} className="t-body text-slate-600"><strong className="font-semibold text-amitel-ink">{lead}:</strong> {text}</li>)}
  </ul>;
}

/** Dark header with the title, the cover photo half over its edge, then the text beside the other articles. */
export function BlogArticle({ post }: { post: BlogPost }) {
  const others = blogPosts.filter(({ slug }) => slug !== post.slug);
  return <article>
    <header className="hero-sky relative isolate overflow-hidden bg-amitel-ink text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_50%_0%,rgb(229_25_36/.26),transparent_70%)]" />
      <div aria-hidden="true" className="hero-sky-lines absolute inset-0 -z-10" />
      <Container className="pb-40 pt-10 text-center sm:pt-14 lg:pb-56 lg:pt-16">
        <nav aria-label="Breadcrumb" className="svc-fade">
          <ol className="flex items-center justify-center gap-2 text-sm text-white/60">
            <li><Link href={routes.home} className="transition-colors hover:text-white">Home</Link></li>
            <li aria-hidden="true"><ChevronRight size={14} /></li>
            <li><Link href={routes.blog} className="transition-colors hover:text-white">{blogPage.label}</Link></li>
          </ol>
        </nav>
        <h1 className="t-h2 svc-fade mx-auto mt-6 max-w-4xl text-balance">{post.title}</h1>
      </Container>
    </header>

    <div className="bg-white pb-16 lg:pb-24">
      <Container>
        <div className="svc-fade relative z-10 mx-auto -mt-32 aspect-[16/9] max-w-5xl overflow-hidden rounded-3xl bg-slate-200 shadow-[0_40px_80px_-40px_rgba(7,13,24,.6)] lg:-mt-44">
          <Image src={post.image} alt={post.alt} fill preload sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            {post.blocks.map((block, index) => <Block key={index} block={block} />)}
            <Link href={routes.blog} className="group mt-12 inline-flex items-center gap-2 text-sm font-semibold text-amitel-ink transition-colors hover:text-amitel-red">
              <ArrowLeft size={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />{blogPage.back}
            </Link>
          </div>

          <aside className="lg:col-span-4">
            <div className="grid gap-6 lg:sticky lg:top-24">
              <div className="rounded-2xl border border-slate-200 bg-amitel-bg p-5">
                <h2 className="t-label text-amitel-red">{blogPage.more}</h2>
                <ul className="mt-4 grid gap-4">
                  {others.map((other) => <li key={other.slug}>
                    <Link href={blogHref(other.slug)} className="group flex items-center gap-3.5">
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-slate-200"><Image src={other.image} alt="" fill sizes="64px" className="object-cover transition-transform duration-500 group-hover:scale-110" /></span>
                      <span className="line-clamp-3 text-sm font-semibold leading-snug text-amitel-ink transition-colors group-hover:text-amitel-red">{other.title}</span>
                    </Link>
                  </li>)}
                </ul>
              </div>
              <div className="relative isolate overflow-hidden rounded-2xl bg-amitel-ink p-6 text-white">
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(80%_80%_at_100%_0%,rgb(229_25_36/.4),transparent_65%)]" />
                <p className="t-h4">{blogPage.cta.title}</p>
                <Link href={routes.contact} className="group mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-amitel-red px-5 text-sm font-semibold transition-colors hover:bg-[#f0202b] focus-visible:outline-white">
                  {blogPage.cta.button}<ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  </article>;
}
