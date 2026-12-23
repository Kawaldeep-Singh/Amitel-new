"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEventHandler } from "react";
import { ArrowRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { commonCopy, contact, navigation, socials } from "@/data/home";
import { openQuote } from "@/lib/smoothScroll";
import { isV1Path, routes as defaultRoutes, v1Routes } from "@/lib/routes";

type SolutionItem = NonNullable<(typeof navigation)[number]["items"]>[number];
const solutions = navigation.reduce<SolutionItem[]>((items, item) => {
  if (item.items) items.push(...item.items);
  return items;
}, []);

export function Header() {
  /* The V2 design of a page (/v2, /v2/...) counts as that page in the menu. */
  const pathname = usePathname().replace(/^\/v2(?=\/|$)/, "") || "/";
  /* Inside the V1 design, Home and About stay in V1. */
  const routes = isV1Path(pathname) ? v1Routes : defaultRoutes;
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const solutionsButton = useRef<HTMLButtonElement>(null);
  const mobileMenuButton = useRef<HTMLButtonElement>(null);
  const megaMenu = useRef<HTMLDivElement>(null);
  const focusFirstSolutionOnOpen = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (megaOpen && focusFirstSolutionOnOpen.current) {
      megaMenu.current?.querySelector<HTMLElement>("a")?.focus();
      focusFirstSolutionOnOpen.current = false;
    }
  }, [megaOpen]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (!drawerOpen) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setDrawerOpen(false); mobileMenuButton.current?.focus(); }
      if (event.key === "Tab" && root.current) {
        const items = root.current.querySelectorAll<HTMLElement>("[data-drawer] a, [data-drawer] button");
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    root.current?.querySelector<HTMLElement>("[data-drawer] button")?.focus();
    return () => { document.body.style.overflow = oldOverflow; document.removeEventListener("keydown", onKey); };
  }, [drawerOpen]);
  useEffect(() => {
    const onOutside = (event: MouseEvent) => { if (root.current && !root.current.contains(event.target as Node)) setMegaOpen(false); };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);
  const active = (href: string) => pathname === href;
  const solutionActive = solutions.some((item) => active(item.href));
  const drawerLink = (href: string) => ({ href, onClick: () => setDrawerOpen(false), "aria-current": active(href) ? "page" as const : undefined, className: `block border-b py-4 text-lg font-semibold ${active(href) ? "border-amitel-red text-amitel-red" : ""}` });
  const closeNavigation = () => { setMegaOpen(false); setDrawerOpen(false); };
  const openMega = () => {
    if (timer.current) clearTimeout(timer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setMegaOpen(false), 180);
  };
  const toggleMega = () => {
    if (timer.current) clearTimeout(timer.current);
    setMegaOpen((value) => !value);
  };
  const onMegaKeyDown: KeyboardEventHandler<HTMLDivElement> = (event) => {
    if (event.key === "Escape") {
      setMegaOpen(false);
      solutionsButton.current?.focus();
    }
  };

  return <>
    <div className="hidden h-10 bg-amitel-ink text-xs text-white/80 md:block"><div className="container-x flex h-full items-center justify-between">
      <div className="flex items-center gap-6">
        <a className="topbar-link group" href={contact.phoneHref}><span className="topbar-icon"><Phone size={13} className="topbar-ring" aria-hidden="true"/></span><span>24/7 Support: {contact.phoneDisplay}</span></a>
        <a className="topbar-link group" href={`mailto:${contact.email}`}><span className="topbar-icon"><Mail size={13} className="topbar-hop" aria-hidden="true"/></span>{contact.email}</a>
      </div>
      <div className="flex items-center gap-5">
        <span className="topbar-link group cursor-default"><span className="topbar-icon"><MapPin size={13} className="topbar-drop" aria-hidden="true"/></span>Noida, Delhi NCR</span>
        <span aria-hidden="true" className="h-4 w-px bg-white/15" />
        <div className="flex items-center gap-1.5">{socials.map((social) => <a key={social.name} aria-label={`Amitel on ${social.name}`} href={social.href} target="_blank" rel="noreferrer" className="topbar-social"><SocialIcon name={social.name} className="size-3.5" /></a>)}</div>
      </div>
    </div></div>
    <header ref={root} className="sticky top-0 z-50">
    <div className={`border-b border-slate-200/80 bg-white/95 backdrop-blur transition-[box-shadow] ${scrolled ? "shadow-sm" : ""}`}>
      <div className={`container-x grid grid-cols-[1fr_auto] items-center gap-5 transition-[height] duration-200 lg:grid-cols-[1fr_auto_1fr] ${scrolled ? "h-16" : "h-[72px]"}`}>
        <Link href={routes.home} onClick={closeNavigation} aria-label="Amitel home" className="justify-self-start"><ImageOrPlaceholder src="/images/logo/amitel-wordmark.webp" alt="Amitel logo" className="h-11 w-36" imageClassName="object-contain object-left" sizes="144px" fallbackText="AMITEL"/></Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 justify-self-center lg:flex">
            <Link href={routes.home} onClick={closeNavigation} aria-current={active(routes.home) ? "page" : undefined} className={`nav-underline ${active(routes.home) ? "active" : ""}`}>Home</Link>
            <Link href={routes.about} onClick={closeNavigation} aria-current={active(routes.about) ? "page" : undefined} className={`nav-underline ${active(routes.about) ? "active" : ""}`}>About Us</Link>
            <div onMouseEnter={openMega} onMouseLeave={closeMegaSoon} onKeyDown={onMegaKeyDown}>
              <button ref={solutionsButton} type="button" aria-haspopup="true" aria-expanded={megaOpen} aria-controls="solutions-menu" onClick={toggleMega} onKeyDown={(event) => { if (event.key === "ArrowDown") { event.preventDefault(); focusFirstSolutionOnOpen.current = true; openMega(); } }} className={`nav-underline inline-flex items-center gap-1 ${solutionActive ? "active" : ""}`}>Solutions<ChevronDown size={15}/></button>
              <div ref={megaMenu} id="solutions-menu" onMouseEnter={openMega} onMouseLeave={closeMegaSoon} className={`mega-menu border-b border-slate-200 bg-white shadow-xl ${megaOpen ? "is-open" : "pointer-events-none"}`} aria-hidden={!megaOpen}>
                <div className="container-x grid grid-cols-3 gap-6 py-8">
                  <SolutionColumn title="Internet Leased Line" entries={solutions.slice(0,2)} current={pathname} onNavigate={closeNavigation} onKeyDown={(event) => { if (event.key === "Escape") setMegaOpen(false); if (event.key === "ArrowDown") { event.preventDefault(); (event.currentTarget.nextElementSibling?.querySelector("a") as HTMLElement | null)?.focus(); } }}/>
                  <SolutionColumn title="Network Solution" entries={solutions.slice(2)} current={pathname} onNavigate={closeNavigation} onKeyDown={(event) => { if (event.key === "Escape") setMegaOpen(false); }}/>
                  <div className="rounded-2xl bg-amitel-bg p-5"><ImageOrPlaceholder src="/images/solutions/ill.jpg" alt="Business internet connection" className="h-28 rounded-xl" imageClassName="object-cover" sizes="300px"/><h3 className="mt-4 text-base font-semibold">Not sure what you need?</h3><p className="mt-1 text-sm text-slate-500">We’ll help you find the right connection.</p><Button href={routes.contact} onClick={closeNavigation} className="mt-4 min-h-11 px-5 py-2.5 text-sm">Talk to an Expert</Button></div>
                </div>
              </div>
            </div>
            <Link href={routes.blog} onClick={closeNavigation} aria-current={active(routes.blog) ? "page" : undefined} className={`nav-underline ${active(routes.blog) ? "active" : ""}`}>Blog</Link>
            <Link href={routes.contact} onClick={closeNavigation} aria-current={active(routes.contact) ? "page" : undefined} className={`nav-underline ${active(routes.contact) ? "active" : ""}`}>Contact</Link>
          </nav>
        <div className="flex items-center justify-end gap-4">
        <div className="hidden xl:flex"><Button type="button" onClick={() => { closeNavigation(); openQuote(); }} className="group min-h-11 gap-2 px-5 py-2.5 text-[0.9375rem]">{commonCopy.getQuote}<ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5"/></Button></div>
        <button ref={mobileMenuButton} type="button" onClick={() => { setMobileSolutionsOpen(solutionActive); setDrawerOpen(true); }} aria-label="Open menu" aria-expanded={drawerOpen} aria-controls="mobile-drawer" className="rounded-xl border border-slate-200 p-2.5 text-amitel-navy lg:hidden"><Menu/></button>
        </div>
      </div>
    </div>
    {drawerOpen && <div className="fixed inset-0 z-[60] bg-slate-950/40 lg:hidden" onClick={() => setDrawerOpen(false)}>
      <aside id="mobile-drawer" data-drawer role="dialog" aria-modal="true" aria-label="Mobile navigation" onClick={(event) => event.stopPropagation()} className="ml-auto flex h-full w-[88%] max-w-sm flex-col bg-white p-5 shadow-2xl">
        <div className="flex items-center justify-between"><Link href={routes.home} aria-label="Amitel home"><ImageOrPlaceholder src="/images/logo/amitel-wordmark.webp" alt="Amitel logo" className="h-11 w-36" imageClassName="object-contain object-left" sizes="144px" fallbackText="AMITEL"/></Link><button type="button" aria-label="Close menu" onClick={() => setDrawerOpen(false)} className="rounded-xl border border-slate-200 p-2"><X/></button></div>
        <nav className="mt-8 flex-1 overflow-y-auto" aria-label="Mobile navigation"><Link {...drawerLink(routes.home)}>Home</Link><Link {...drawerLink(routes.about)}>About Us</Link>
          <button type="button" aria-expanded={mobileSolutionsOpen} onClick={() => setMobileSolutionsOpen((value) => !value)} className={`flex w-full items-center justify-between border-b py-4 text-lg font-semibold ${solutionActive ? "border-amitel-red text-amitel-red" : ""}`}>Solutions<ChevronDown size={18}/></button>
          {mobileSolutionsOpen && <div className="grid gap-1 border-b py-2 pl-3">{solutions.map((item) => <Link key={item.href} onClick={() => setDrawerOpen(false)} href={item.href} aria-current={active(item.href) ? "page" : undefined} className={`rounded-lg px-3 py-3 text-sm ${active(item.href) ? "bg-red-50 font-semibold text-amitel-red" : "text-slate-600 hover:bg-slate-50"}`}>{item.label}</Link>)}</div>}
          <Link {...drawerLink(routes.blog)}>Blog</Link><Link {...drawerLink(routes.contact)}>Contact</Link>
        </nav>
        <button type="button" onClick={() => { setDrawerOpen(false); openQuote(); }} className="mt-4 w-full rounded-xl bg-amitel-ink px-4 py-3.5 text-center text-sm font-semibold text-white">{commonCopy.getQuote}</button>
        <div className="grid grid-cols-2 gap-3 pt-3"><a href={contact.phoneHref} className="rounded-xl bg-amitel-red px-4 py-3 text-center text-sm font-semibold text-white">Call Now</a><a href={contact.whatsapp} className="rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white">WhatsApp</a></div>
      </aside>
    </div>}
    </header>
  </>;
}

function SolutionColumn({ title, entries, current, onNavigate, onKeyDown }: { title: string; entries: typeof solutions; current: string; onNavigate: () => void; onKeyDown: KeyboardEventHandler<HTMLDivElement> }) {
  return <div onKeyDown={onKeyDown}><h3 className="mb-3 text-base font-semibold text-amitel-navy">{title}</h3><div className="grid gap-1">{entries.map((item) => <Link key={item.href} href={item.href} onClick={onNavigate} aria-current={current === item.href ? "page" : undefined} className={`group flex items-center gap-3 rounded-xl p-2 ${current === item.href ? "bg-red-50" : "hover:bg-slate-50"}`}><span className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${current === item.href ? "bg-amitel-red text-white" : "bg-red-50 text-amitel-red"}`}>↗</span><span className="min-w-0"><span className={`block text-base font-semibold ${current === item.href ? "text-amitel-red" : ""}`}>{item.label}</span><span className="block truncate text-sm text-slate-500">{item.description}</span></span></Link>)}</div></div>;
}
