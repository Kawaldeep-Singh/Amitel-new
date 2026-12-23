"use client";

import { lazy, Suspense, useEffect, useRef, useState, type Ref } from "react";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { LeadFormProps } from "@/components/home/LeadForm";
import { contact, feasibilityCopy, footerCopy, RESPONSE_TIME } from "@/data/home";
import { cn } from "@/lib/utils";

/** The form's outline while its code loads: the same labels, boxes and button, so nothing moves when it arrives. */
function LeadFormSkeleton({ className, steps = false, ref }: { className?: string; steps?: boolean; ref?: Ref<HTMLDivElement> }) {
  const labels = feasibilityCopy.labels;
  const box = "mt-1.5 block min-h-11 rounded-lg border border-slate-200 bg-slate-50/70";
  const small = steps ? [labels.name, labels.phone, labels.email, labels.company] : [labels.name, labels.phone, labels.email, labels.company, labels.city, labels.pincode];
  return <div ref={ref} aria-busy="true" className={cn("relative grid gap-x-4 gap-y-3.5 sm:grid-cols-2", className)}>
    {steps && <div className="sm:col-span-2"><div className="h-5" /><div className="mt-2.5 grid grid-cols-2 gap-1.5"><span className="h-1 rounded-full bg-amitel-red" /><span className="h-1 rounded-full bg-slate-200" /></div></div>}
    {small.map((label) => <div key={label}><span className="text-sm font-semibold text-slate-700">{label}</span><span className={box} /></div>)}
    {!steps && <>
      <div className="sm:col-span-2"><span className="text-sm font-semibold text-slate-700">{labels.product}</span><span className={box} /></div>
      <div className="sm:col-span-2"><span className="text-sm font-semibold text-slate-700">{labels.message}</span><span className={cn(box, "min-h-[4.375rem] sm:min-h-[4.125rem]")} /></div>
    </>}
    <div className="sm:col-span-2 pt-1.5"><Button type="button" disabled>{steps ? feasibilityCopy.steps.next : feasibilityCopy.submit}<ArrowRight size={16} aria-hidden="true" /></Button></div>
  </div>;
}

const LeadFormCode = lazy(() => import("@/components/home/LeadForm").then((module) => ({ default: module.LeadForm })));

/* What tells us the visitor is active on the page: from then on the form may be needed at any moment. */
const wakeEvents = ["pointerdown", "keydown", "touchstart", "wheel", "scroll"] as const;

/**
 * The enquiry form itself, without a section around it. Also used in the Contact page hero and the quote pop-up.
 * Its code (form and validation libraries) is fetched when the form comes near the screen or the visitor starts
 * to use the page, so it does not slow the first load. eager: fetch at once (the pop-up, which is opened on purpose).
 * idPrefix: keeps the field ids unique when a second copy of the form is on the page (the quote pop-up).
 * steps: splits the form in two (contact details, then the rest); used by the quote pop-up.
 */
export function LeadForm({ eager = false, ...props }: LeadFormProps & { eager?: boolean }) {
  const [ready, setReady] = useState(eager);
  const marker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ready) return;
    const load = () => setReady(true);
    const observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) load(); }, { rootMargin: "600px 0px" });
    if (marker.current) observer.observe(marker.current);
    wakeEvents.forEach((name) => window.addEventListener(name, load, { passive: true, once: true }));
    return () => {
      observer.disconnect();
      wakeEvents.forEach((name) => window.removeEventListener(name, load));
    };
  }, [ready]);

  const skeleton = <LeadFormSkeleton ref={marker} className={props.className} steps={props.steps} />;
  return ready ? <Suspense fallback={skeleton}><LeadFormCode {...props} /></Suspense> : skeleton;
}

/** Phone, WhatsApp, email and office as rows on the dark panel of the enquiry section. */
const connectRows = [
  { icon: Phone, label: footerCopy.cards.call, value: contact.phoneDisplay, href: contact.phoneHref, tone: "bg-amitel-red" },
  { icon: MessageCircle, label: footerCopy.cards.whatsapp, value: footerCopy.cards.whatsappValue, href: contact.whatsapp, tone: "bg-emerald-600", external: true },
  { icon: Mail, label: footerCopy.cards.email, value: contact.email, href: `mailto:${contact.email}`, tone: "bg-white/10" },
  { icon: MapPin, label: feasibilityCopy.companyName, value: contact.address, tone: "bg-white/10" },
];

export function FeasibilityForm({ variant2 = false, className, product }: { variant2?: boolean; className?: string; product?: string } = {}) {
  if (!variant2) return <section id="feasibility" className={cn("section-gap bg-amitel-bg", className)}>
    <Container>
      <div className="grid overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_40px_90px_-60px_rgba(5,11,20,.55)] lg:grid-cols-12">
        <aside className="relative isolate overflow-hidden bg-amitel-ink px-6 py-9 text-white sm:px-10 sm:py-11 lg:col-span-5 lg:flex lg:flex-col lg:justify-between lg:p-12">
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(75%_55%_at_0%_0%,rgb(229_25_36/.32),transparent_70%)]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]" />
          <div aria-hidden="true" className="absolute -bottom-24 -right-24 -z-10 size-72 rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute -bottom-12 -right-12 -z-10 size-44 rounded-full border border-white/10" />
          <div className="max-lg:text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-3 py-1.5 text-xs font-semibold text-slate-200">
              <span className="relative flex size-2"><span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70 motion-reduce:hidden" /><span className="relative inline-flex size-2 rounded-full bg-emerald-400" /></span>
              {footerCopy.availability}
            </p>
            <h2 className="t-h2 mt-5 text-white"><AccentTitle title={feasibilityCopy.title} accent="Connect" light /></h2>
            <p className="t-lead mt-4 text-slate-300 max-lg:mx-auto lg:max-w-md">{feasibilityCopy.description}</p>
          </div>
          <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:mt-10 lg:grid-cols-1">
            {connectRows.map(({ icon: Icon, label, value, href, tone, external }) => {
              const body = <>
                <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-10", tone)}><Icon size={17} aria-hidden="true" /></span>
                <span className="min-w-0"><span className="block text-xs font-medium text-slate-400">{label}</span><span className="mt-0.5 block text-sm font-semibold leading-snug text-white">{value}</span></span>
              </>;
              const row = "flex h-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[.04] px-3 py-3 sm:gap-3.5 sm:px-4 sm:py-3.5";
              return <li key={label}>{href
                ? <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={cn(row, "transition hover:border-white/20 hover:bg-white/[.09]")}>{body}</a>
                : <div className={row}>{body}</div>}</li>;
            })}
          </ul>
        </aside>
        <LeadForm product={product} className="px-6 py-8 sm:px-10 sm:py-11 lg:col-span-7 lg:p-12" />
      </div>
    </Container>
  </section>;

  return <section id="feasibility" className={cn("section-gap", variant2 ? "bg-white" : "bg-amitel-bg", className)}>
    <Container>
      <div className="grid grid-cols-12 items-start gap-6 lg:gap-8">
        <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-32"><SectionHeader eyebrow={variant2 ? "Get connected" : undefined} title={variant2 ? "Get your business online with dedicated internet" : feasibilityCopy.title} accent="Connect" description={feasibilityCopy.description} />
          {variant2 ? <>
            <div className="mt-7 grid gap-2">{["Free feasibility check", `Quote within ${RESPONSE_TIME}`, "No data cap"].map((benefit) => <p key={benefit} className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm">{benefit}</p>)}</div>
            <div className="mt-5 flex flex-wrap gap-3"><Button href={contact.phoneHref} variant="secondary">Call us</Button><Button href={contact.whatsapp} variant="ghost">WhatsApp</Button></div>
          </> : <div className="mt-8 rounded-2xl bg-amitel-ink p-6 text-white"><p className="t-label text-red-300">{feasibilityCopy.companyName}</p><p className="t-small mt-2 text-slate-300">{contact.address}</p><a href={contact.phoneHref} className="t-h4 mt-4 inline-block text-white">{contact.phoneDisplay}</a></div>}
        </div>
        <LeadForm variant2={variant2} product={product} className={`col-span-12 rounded-2xl border border-slate-200/80 ${variant2 ? "bg-amitel-bg" : "bg-white"} p-5 shadow-sm sm:p-7 lg:col-span-7`} />
      </div>
    </Container>
  </section>;
}
