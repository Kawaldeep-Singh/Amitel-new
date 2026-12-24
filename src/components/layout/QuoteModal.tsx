"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { CheckCircle2, Mail, MessageCircle, Phone, X } from "lucide-react";
import { LeadForm } from "@/components/home/FeasibilityForm";
import { Button } from "@/components/ui/Button";
import { clientConnect, clientWhy } from "@/data/client";
import { commonCopy, contact, feasibilityCopy, footerCopy } from "@/data/home";
import { getActiveLenis } from "@/lib/smoothScroll";
import { plainPath, routes } from "@/lib/routes";

/* On a service page the pop-up asks about that service first. */
const productByPath: Record<string, string> = {
  [routes.ill]: feasibilityCopy.products[0],
  [routes.managedIll]: feasibilityCopy.products[1],
  [routes.wifi]: feasibilityCopy.products[2],
  [routes.network]: feasibilityCopy.products[3],
  [routes.security]: feasibilityCopy.products[4],
};

/* Three reasons from the "Why Amitel?" list, shown beside the form. */
const reasons = clientWhy.points.slice(0, 3);

/**
 * The "Get a Quote" pop-up: Amitel panel on the left, the site's enquiry form on the right.
 * Mounted once in the root layout; open it with openQuote() from src/lib/smoothScroll.ts.
 * A sheet that rises from the bottom on phones, a centred card from tablets up.
 */
export function QuoteModal() {
  const pathname = usePathname();
  /* The page the pop-up was opened on: moving to another page closes it. */
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const [product, setProduct] = useState<string | undefined>();
  const [bandwidth, setBandwidth] = useState<string | undefined>();
  const [round, setRound] = useState(0);
  /* The request went through: a short thank-you takes the place of the form. */
  const [sent, setSent] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpenOn(null), []);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ product?: string; bandwidth?: string }>).detail;
      opener.current = document.activeElement as HTMLElement | null;
      setProduct(detail?.product ?? productByPath[plainPath(window.location.pathname)]);
      setBandwidth(detail?.bandwidth);
      setRound((value) => value + 1);
      setSent(false);
      setOpenOn(window.location.pathname);
    };
    /* Sent by any form on the site; the pop-up may be open already or not. */
    const onSent = () => {
      if (!panel.current) opener.current = document.activeElement as HTMLElement | null;
      setSent(true);
      setOpenOn(window.location.pathname);
    };
    window.addEventListener("amitel:quote", onOpen);
    window.addEventListener("amitel:sent", onSent);
    return () => { window.removeEventListener("amitel:quote", onOpen); window.removeEventListener("amitel:sent", onSent); };
  }, []);

  /* While open: the page stays still, Escape closes, focus stays inside, and goes back to the button on close. */
  useEffect(() => {
    if (!open) return;
    const lenis = getActiveLenis();
    lenis?.stop();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    /* The form puts the cursor in its first field once it is loaded; until then focus waits on the panel. */
    panel.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { close(); return; }
      if (event.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), input:not([tabindex='-1']), select, textarea")];
      if (!items.length) return;
      const [head, tail] = [items[0], items[items.length - 1]];
      if (event.shiftKey && document.activeElement === head) { event.preventDefault(); tail.focus(); }
      else if (!event.shiftKey && document.activeElement === tail) { event.preventDefault(); head.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = before;
      lenis?.start();
      opener.current?.focus?.({ preventScroll: true });
    };
  }, [open, close]);

  /* The form is gone once the request is sent, so focus moves to the Close button. */
  useEffect(() => { if (open && sent) panel.current?.querySelector<HTMLElement>("[data-sent-close]")?.focus({ preventScroll: true }); }, [open, sent]);

  if (!open) return null;

  if (sent) return createPortal(<div className="quote-backdrop fixed inset-0 z-[90] flex items-end justify-center bg-amitel-ink/70 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
    <div key="sent" ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="quote-title" aria-describedby="quote-text"
      className="quote-panel relative w-full overflow-hidden rounded-t-3xl bg-white px-6 pb-8 pt-10 text-center shadow-[0_40px_120px_-30px_rgba(7,13,24,.6)] outline-none sm:max-w-md sm:rounded-3xl sm:px-10 sm:py-11">
      <span aria-hidden="true" className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/60"><CheckCircle2 size={34} /></span>
      <h2 id="quote-title" className="t-h3 mt-7 text-balance text-amitel-ink">{feasibilityCopy.success.title}</h2>
      <p id="quote-text" className="t-body mt-2 text-slate-600">{feasibilityCopy.success.text}</p>
      <Button type="button" onClick={close} data-sent-close className="mt-7 w-full">{feasibilityCopy.success.close}</Button>
    </div>
  </div>, document.body);

  return createPortal(<div className="quote-backdrop fixed inset-0 z-[90] flex items-end justify-center bg-amitel-ink/70 backdrop-blur-sm sm:items-center sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
    <div ref={panel} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="quote-title" aria-describedby="quote-text"
      className="quote-panel relative flex outline-none max-h-[92svh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_40px_120px_-30px_rgba(7,13,24,.6)] sm:max-h-[92svh] sm:max-w-5xl sm:rounded-3xl lg:flex-row">

      <button type="button" onClick={close} aria-label="Close" className="absolute right-4 top-4 z-10 flex size-10 items-center justify-center rounded-full bg-white/90 text-amitel-ink shadow-md ring-1 ring-slate-200 transition hover:bg-amitel-red hover:text-white hover:ring-amitel-red lg:bg-white/10 lg:text-white lg:ring-white/20">
        <X size={18} aria-hidden="true" />
      </button>

      {/* Amitel panel: a short band on phones, a column from large screens up */}
      <aside className="relative isolate shrink-0 overflow-hidden bg-amitel-ink px-6 pb-6 pt-7 text-white sm:px-8 lg:order-2 lg:flex lg:w-[38%] lg:flex-col lg:justify-between lg:p-10">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_100%_0%,rgb(229_25_36/.35),transparent_70%)]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]" />
        <div>
          <Image src="/images/logo/amitel-wordmark-light.webp" alt="Amitel" width={1200} height={348} sizes="140px" className="h-9 w-auto lg:h-10" />
          <ul className="mt-6 hidden gap-3 lg:grid">
            {reasons.map((reason) => <li key={reason} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm font-semibold">
              <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 text-[#ff6b71]" />{reason}
            </li>)}
          </ul>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2 text-sm lg:mt-8 lg:grid-cols-1 lg:gap-3">
          <a href={contact.phoneHref} className="flex items-center gap-3 rounded-xl bg-white/[.06] px-3 py-2.5 font-semibold transition hover:bg-white/[.12] lg:px-4 lg:py-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-amitel-red"><Phone size={15} aria-hidden="true" /></span><span className="lg:hidden">{commonCopy.callUs}</span><span className="hidden lg:inline">{contact.phoneDisplay}</span>
          </a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl bg-white/[.06] px-3 py-2.5 font-semibold transition hover:bg-white/[.12] lg:px-4 lg:py-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600"><MessageCircle size={15} aria-hidden="true" /></span><span className="lg:hidden">{footerCopy.cards.whatsapp}</span><span className="hidden lg:inline">{commonCopy.whatsapp}</span>
          </a>
          <a href={`mailto:${contact.email}`} className="hidden items-center gap-3 rounded-xl bg-white/[.06] px-4 py-3 font-semibold transition hover:bg-white/[.12] lg:flex">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10"><Mail size={15} aria-hidden="true" /></span>{contact.email}
          </a>
        </div>
      </aside>

      {/* The form */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pb-7 pt-6 sm:px-8 lg:order-1 lg:px-10 lg:py-8" data-lenis-prevent>
        <p className="t-label text-amitel-red">{clientConnect.title}</p>
        <h2 id="quote-title" className="t-h3 mt-1 text-amitel-ink">{commonCopy.getQuote}</h2>
        <p id="quote-text" className="t-small mt-2 max-w-md text-slate-600">{clientConnect.text}</p>
        <LeadForm key={round} eager autoFocus idPrefix="quote-" product={product} bandwidth={bandwidth} steps className="mt-5" />
      </div>
    </div>
  </div>, document.body);
}
