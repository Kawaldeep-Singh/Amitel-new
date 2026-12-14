"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Plus } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { contact, feasibilityCopy, plansCopy } from "@/data/home";
import { v2Contact, v2Coverage } from "@/data/v2";
import { clientConnect, clientFaq } from "@/data/client";
import { gsap } from "@/lib/gsap";
import { scrollWithLenis } from "@/lib/smoothScroll";
import { submitLead } from "@/lib/submitLead";
import { SectionLabel, SplitReveal, motionOkQuery } from "@/components/v2/primitives";

/* ---------------- Coverage ---------------- */

export function V2Coverage({ index = "08" }: { index?: string }) {
  const root = useRef<HTMLElement>(null);
  const [pincode, setPincode] = useState("");
  const [error, setError] = useState("");

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(motionOkQuery, () => {
      const q = gsap.utils.selector(root);
      gsap.fromTo(q("[data-cov-bg]"), { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(q("[data-city]"), { yPercent: 100, autoAlpha: 0, duration: 1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: q("[data-cities]")[0], start: "top 80%", once: true } });
    });
    return () => mm.revert();
  }, { scope: root });

  const check = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(pincode)) { setError("Enter a valid 6-digit pincode."); return; }
    setError("");
    window.dispatchEvent(new CustomEvent("amitel:prefill", { detail: { pincode } }));
    scrollWithLenis("#v2-contact", { offset: -80 });
  };

  return <section ref={root} className="relative isolate overflow-hidden bg-v2-ink py-24 text-white sm:py-32">
    <div data-cov-bg className="absolute -inset-y-[12%] inset-x-0 -z-10">
      <Image src={v2Coverage.image} alt="" fill sizes="100vw" className="object-cover opacity-45" />
    </div>
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-v2-ink via-v2-ink/80 to-v2-ink/30" />
    <div className="container-x grid gap-14 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-6">
        <SectionLabel index={index} light>{v2Coverage.label}</SectionLabel>
        <SplitReveal className="v2-display mt-6 text-[clamp(2.2rem,5vw,4.6rem)] font-medium leading-[.98] tracking-[-.045em]">{v2Coverage.title}</SplitReveal>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65">{v2Coverage.text}</p>
        <form onSubmit={check} noValidate className="mt-10 max-w-md">
          <label htmlFor="v2-cov-pin" className="font-mono text-[11px] uppercase tracking-[.16em] text-white/55">Your office pincode</label>
          <div className={`mt-3 flex items-center border-b-2 transition-colors ${error ? "border-red-400" : "border-white/30 focus-within:border-white"}`}>
            <MapPin size={18} aria-hidden="true" className="shrink-0 text-white/50" />
            <input id="v2-cov-pin" inputMode="numeric" autoComplete="postal-code" maxLength={6} value={pincode} onChange={(event) => { setPincode(event.target.value.replace(/\D/g, "")); if (error) setError(""); }} aria-invalid={error ? "true" : "false"} aria-describedby={error ? "v2-cov-err" : undefined} placeholder="201301" className="h-14 w-full bg-transparent px-3 text-xl text-white outline-none placeholder:text-white/30 focus-visible:outline-none" />
            <button type="submit" className="group inline-flex shrink-0 items-center gap-2 py-2 text-sm font-semibold">Check<ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></button>
          </div>
          {error && <p id="v2-cov-err" role="alert" className="mt-2 text-sm text-red-300">{error}</p>}
        </form>
      </div>
      <ul data-cities className="lg:col-span-5 lg:col-start-8">
        {v2Coverage.cities.map((city) => <li key={city} className="overflow-hidden border-b border-white/12">
          <span data-city className="v2-display flex items-center justify-between py-3 text-[clamp(1.6rem,3vw,2.6rem)] font-medium tracking-[-.03em]">{city}<span aria-hidden="true" className="size-2 rounded-full bg-amitel-red" /></span>
        </li>)}
      </ul>
    </div>
  </section>;
}

/* ---------------- FAQ ---------------- */

export function V2Faq({ index = "09", clientOnly = false }: { index?: string; clientOnly?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  return <section id="faq" className="bg-v2-paper py-24 text-v2-ink sm:py-32">
    <div className="container-x grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <SectionLabel index={index}>{clientFaq.label}</SectionLabel>
          <SplitReveal className="v2-display mt-6 text-[clamp(2.1rem,4vw,3.6rem)] font-medium leading-[1] tracking-[-.045em]">{clientFaq.title}</SplitReveal>
          {!clientOnly && <p className="mt-6 text-base text-v2-ink/60">Still unsure? <a href={contact.phoneHref} className="font-semibold text-v2-ink underline decoration-amitel-red decoration-2 underline-offset-4">Call {contact.phoneDisplay}</a></p>}
        </div>
      </div>
      <ul className="border-t border-v2-line lg:col-span-7 lg:col-start-6">
        {clientFaq.items.map((item, itemIndex) => {
          const isOpen = open === itemIndex;
          const buttonId = `${baseId}-q-${itemIndex}`;
          const panelId = `${baseId}-a-${itemIndex}`;
          return <li key={item.q} className="border-b border-v2-line">
            <h3>
              <button id={buttonId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : itemIndex)} className="group flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="v2-display text-xl font-medium tracking-tight sm:text-2xl">{item.q}</span>
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${isOpen ? "rotate-45 border-amitel-red bg-amitel-red text-white" : "border-v2-ink/20 group-hover:border-v2-ink"}`}><Plus size={18} aria-hidden="true" /></span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} className={`v2-accordion ${isOpen ? "is-open" : ""}`}>
              <div className="overflow-hidden"><p className="max-w-2xl pb-7 pr-14 text-base leading-relaxed text-v2-ink/65">{item.a}</p></div>
            </div>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}

/* ---------------- Contact form ---------------- */

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Use a 10-digit Indian mobile number."),
  email: z.string().email("Enter a valid email address."),
  company: z.string().trim().min(1, "Enter your company name."),
  city: z.string().trim().min(1, "Enter your city."),
  pincode: z.string().max(10).optional(),
  product: z.string().min(1, "Choose a service."),
  message: z.string().max(2000).optional(),
  website: z.string().max(0).optional(),
});
type Values = z.infer<typeof schema>;

export function V2Contact({ index = "10", clientOnly = false }: { index?: string; clientOnly?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema), defaultValues: { pincode: "", website: "", product: feasibilityCopy.products[0] } });

  useEffect(() => {
    const prefill = (event: Event) => {
      const detail = (event as CustomEvent<{ product?: string; pincode?: string }>).detail;
      if (detail?.product) setValue("product", detail.product);
      if (detail?.pincode) setValue("pincode", detail.pincode);
    };
    const plan = (event: Event) => {
      const detail = (event as CustomEvent<{ bandwidth?: string }>).detail;
      if (detail?.bandwidth) setValue("message", `${plansCopy.planMessagePrefix} ${detail.bandwidth} ${plansCopy.planMessageSuffix}`);
    };
    window.addEventListener("amitel:prefill", prefill);
    window.addEventListener("amitel:plan", plan);
    return () => { window.removeEventListener("amitel:prefill", prefill); window.removeEventListener("amitel:plan", plan); };
  }, [setValue]);

  const submit = handleSubmit(async (values) => {
    setStatus("sending");
    try { await submitLead(values); setStatus("success"); } catch { setStatus("error"); }
  });

  const field = "mt-2 h-12 w-full border-0 border-b border-v2-ink/20 bg-transparent px-0 text-base text-v2-ink outline-none transition-colors placeholder:text-v2-ink/30 focus:border-v2-ink focus-visible:outline-none aria-[invalid=true]:border-red-500";
  const label = "font-mono text-[10px] uppercase tracking-[.16em] text-v2-ink/55";
  const err = (message?: string) => message ? <p role="alert" className="mt-1.5 text-xs text-red-600">{message}</p> : null;

  return <section id="v2-contact" className="bg-white py-24 text-v2-ink sm:py-32">
    <div className="container-x grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <SectionLabel index={index}>{clientOnly ? null : v2Contact.label}</SectionLabel>
        <SplitReveal className="v2-display mt-6 text-[clamp(2.6rem,6vw,5.6rem)] font-medium leading-[.92] tracking-[-.05em]">{clientConnect.title}</SplitReveal>
        <p className="mt-6 max-w-sm text-lg leading-relaxed text-v2-ink/60">{clientConnect.text}</p>
        {!clientOnly && <ul className="mt-10 grid gap-3">{v2Contact.points.map((point) => <li key={point} className="flex items-center gap-3 text-sm font-medium"><CheckCircle2 size={18} aria-hidden="true" className="text-amitel-red" />{point}</li>)}</ul>}
        <div className="mt-10 grid gap-2 border-t border-v2-line pt-8 text-sm">
          <a href={contact.phoneHref} className="inline-flex items-center gap-3 font-semibold hover:text-amitel-red"><Phone size={16} aria-hidden="true" />{contact.phoneDisplay}</a>
          <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 text-v2-ink/70 hover:text-amitel-red"><Mail size={16} aria-hidden="true" />{contact.email}</a>
        </div>
      </div>

      <div className="rounded-md bg-v2-paper p-6 sm:p-10 lg:col-span-7">
        {status === "success"
          ? <div role="status" className="flex min-h-[24rem] flex-col items-start justify-center"><CheckCircle2 size={44} aria-hidden="true" className="text-amitel-red" /><p className="v2-display mt-6 text-3xl font-medium tracking-tight">{feasibilityCopy.success}</p></div>
          : <form onSubmit={submit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
            <div><label htmlFor="v2-name" className={label}>{feasibilityCopy.labels.name}</label><input id="v2-name" autoComplete="name" aria-invalid={!!errors.name} className={field} {...register("name")} />{err(errors.name?.message)}</div>
            <div><label htmlFor="v2-phone" className={label}>{feasibilityCopy.labels.phone}</label><input id="v2-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder={feasibilityCopy.phonePlaceholder} aria-invalid={!!errors.phone} className={field} {...register("phone")} />{err(errors.phone?.message)}</div>
            <div><label htmlFor="v2-email" className={label}>{feasibilityCopy.labels.email}</label><input id="v2-email" type="email" autoComplete="email" aria-invalid={!!errors.email} className={field} {...register("email")} />{err(errors.email?.message)}</div>
            <div><label htmlFor="v2-company" className={label}>{feasibilityCopy.labels.company}</label><input id="v2-company" autoComplete="organization" aria-invalid={!!errors.company} className={field} {...register("company")} />{err(errors.company?.message)}</div>
            <div><label htmlFor="v2-city" className={label}>{feasibilityCopy.labels.city}</label><input id="v2-city" autoComplete="address-level2" aria-invalid={!!errors.city} className={field} {...register("city")} />{err(errors.city?.message)}</div>
            <div><label htmlFor="v2-pincode" className={label}>{feasibilityCopy.labels.pincode}</label><input id="v2-pincode" inputMode="numeric" autoComplete="postal-code" className={field} {...register("pincode")} /></div>
            <div className="sm:col-span-2"><label htmlFor="v2-product" className={label}>{feasibilityCopy.labels.product}</label><select id="v2-product" className={`${field} cursor-pointer`} {...register("product")}>{feasibilityCopy.products.map((product) => <option key={product}>{product}</option>)}</select></div>
            <div className="sm:col-span-2"><label htmlFor="v2-message" className={label}>{feasibilityCopy.labels.message}</label><textarea id="v2-message" rows={3} className={`${field} h-auto resize-none py-3`} {...register("message")} /></div>
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" disabled={status === "sending"} className="group inline-flex h-14 items-center gap-3 rounded-full bg-v2-ink pl-6 pr-2 text-sm font-semibold text-white transition-colors hover:bg-amitel-red disabled:opacity-60">{status === "sending" ? feasibilityCopy.sending : feasibilityCopy.submit}<span className="flex size-10 items-center justify-center rounded-full bg-white text-v2-ink transition-transform duration-300 group-hover:rotate-[-45deg]"><ArrowRight size={16} aria-hidden="true" /></span></button>
              {status === "error" && <p role="alert" className="text-sm text-red-600">{feasibilityCopy.error}</p>}
            </div>
          </form>}
      </div>
    </div>
  </section>;
}
