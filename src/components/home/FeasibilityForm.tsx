"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { AccentTitle } from "@/components/ui/AccentTitle";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contact, feasibilityCopy, footerCopy, getRecommendedPlanForEmployees, plansCopy, RESPONSE_TIME } from "@/data/home";
import { submitLead } from "@/lib/submitLead";
import { cn } from "@/lib/utils";

const formSchema = z.object({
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
type FormValues = z.infer<typeof formSchema>;

/** The enquiry form itself, without a section around it. Also used in the Contact page hero. */
/** idPrefix: keeps the field ids unique when a second copy of the form is on the page (the quote pop-up). */
/** steps: splits the form in two (contact details, then the rest); used by the quote pop-up. */
const firstStep = ["name", "phone", "email", "company"] as const;
const textFields = [
  ["name", feasibilityCopy.labels.name, "text"], ["phone", feasibilityCopy.labels.phone, "tel"], ["email", feasibilityCopy.labels.email, "email"], ["company", feasibilityCopy.labels.company, "text"], ["city", feasibilityCopy.labels.city, "text"], ["pincode", feasibilityCopy.labels.pincode, "text"],
] as const;

export function LeadForm({ variant2 = false, className, product: defaultProduct = feasibilityCopy.products[0], idPrefix = "", steps = false, bandwidth }: { variant2?: boolean; className?: string; product?: string; idPrefix?: string; steps?: boolean; bandwidth?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [step, setStep] = useState<1 | 2>(1);
  const stepMoved = useRef(false);
  const { register, handleSubmit, setValue, setFocus, trigger, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues: { pincode: "", website: "", product: defaultProduct, message: bandwidth ? `${plansCopy.planMessagePrefix} ${bandwidth} ${plansCopy.planMessageSuffix}` : "" } });

  useEffect(() => {
    const prefill = (event: Event) => {
      const detail = (event as CustomEvent<{ product?: string; pincode?: string }>).detail;
      if (detail?.product) setValue("product", detail.product);
      if (detail?.pincode) setValue("pincode", detail.pincode);
    };
    const pincode = (event: Event) => setValue("pincode", (event as CustomEvent<string>).detail ?? "");
    const product = (event: Event) => setValue("product", (event as CustomEvent<string>).detail ?? feasibilityCopy.products[0]);
    const plan = (event: Event) => {
      const detail = (event as CustomEvent<string | { bandwidth?: string; employees?: number }>).detail;
      const bandwidth = typeof detail === "string" ? detail : detail?.bandwidth ?? (detail?.employees ? getRecommendedPlanForEmployees(detail.employees).bandwidth : undefined);
      if (bandwidth) setValue("message", `${plansCopy.planMessagePrefix} ${bandwidth} ${plansCopy.planMessageSuffix}`);
    };
    window.addEventListener("amitel:pincode", pincode);
    window.addEventListener("amitel:prefill", prefill);
    window.addEventListener("amitel:product", product);
    window.addEventListener("amitel:plan", plan);
    return () => { window.removeEventListener("amitel:pincode", pincode); window.removeEventListener("amitel:prefill", prefill); window.removeEventListener("amitel:product", product); window.removeEventListener("amitel:plan", plan); };
  }, [setValue]);

  // After Next or Back, put the cursor in the first field of the step now shown.
  useEffect(() => {
    if (!stepMoved.current) return;
    setFocus(step === 1 ? "name" : "city");
  }, [step, setFocus]);

  const goTo = (next: 1 | 2) => { stepMoved.current = true; setStep(next); };
  const nextStep = async () => { if (await trigger([...firstStep], { shouldFocus: true })) goTo(2); };
  const show = (field: string) => !steps || (step === 1) === (firstStep as readonly string[]).includes(field);
  const showRest = !steps || step === 2;

  const submit = handleSubmit(async (values) => {
    setStatus("sending");
    try { await submitLead(values); setStatus("success"); }
    catch { setStatus("error"); }
  });
  const fieldClass = "mt-1.5 min-h-11 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2 text-base sm:text-[0.9375rem] text-amitel-ink outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-amitel-red focus:bg-white focus:ring-4 focus:ring-amitel-red/10";

  return <form onSubmit={steps && step === 1 ? (event) => { event.preventDefault(); void nextStep(); } : submit} className={cn("relative grid gap-x-4 gap-y-3.5 sm:grid-cols-2", className)} noValidate>
    <div className="absolute -left-[10000px] top-auto size-px overflow-hidden"><label htmlFor={`${idPrefix}website`}>Website</label><input id={`${idPrefix}website`} tabIndex={-1} autoComplete="off" {...register("website")}/></div>
    {steps && <div className="sm:col-span-2">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <p className="font-semibold text-amitel-ink" aria-live="polite">{feasibilityCopy.steps.titles[step - 1]}</p>
        <p className="font-medium text-slate-500">{feasibilityCopy.steps.label} {step} {feasibilityCopy.steps.of} 2</p>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-1.5" aria-hidden="true">
        <span className="h-1 rounded-full bg-amitel-red" />
        <span className={cn("h-1 rounded-full transition-colors duration-300", step === 2 ? "bg-amitel-red" : "bg-slate-200")} />
      </div>
    </div>}
    {textFields.filter(([field]) => show(field)).map(([field, label, type]) => <div key={field}>
      <label htmlFor={`${idPrefix}${field}`} className="text-sm font-semibold text-slate-700">{label}</label>
      <input id={`${idPrefix}${field}`} type={type} inputMode={field === "phone" || field === "pincode" ? "numeric" : undefined} autoComplete={field === "name" ? "name" : field === "email" ? "email" : field === "phone" ? "tel" : undefined} maxLength={field === "phone" ? 10 : field === "pincode" ? 6 : undefined} placeholder={field === "phone" ? feasibilityCopy.phonePlaceholder : undefined} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `${idPrefix}${field}-error` : undefined} className={fieldClass} {...register(field)} />
      {errors[field] && <p id={`${idPrefix}${field}-error`} className="mt-1 text-sm text-red-700">{errors[field]?.message}</p>}
    </div>)}
    {showRest && <><div className="sm:col-span-2"><label htmlFor={`${idPrefix}product`} className="text-sm font-semibold text-slate-700">{feasibilityCopy.labels.product}</label><select id={`${idPrefix}product`} className={fieldClass} {...register("product")}>{feasibilityCopy.products.map((product) => <option key={product}>{product}</option>)}</select>{errors.product && <p className="mt-1 text-sm text-red-700">{errors.product.message}</p>}</div>
    <div className="sm:col-span-2"><label htmlFor={`${idPrefix}message`} className="text-sm font-semibold text-slate-700">{feasibilityCopy.labels.message}</label><textarea id={`${idPrefix}message`} rows={2} className={`${fieldClass} resize-y`} {...register("message")} /></div></>}
    <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-1.5">
      {steps && step === 1 ? <Button key="next" type="submit">{feasibilityCopy.steps.next}<ArrowRight size={16} aria-hidden="true"/></Button> : <>
        {steps && <button type="button" onClick={() => goTo(1)} className="inline-flex min-h-12 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-amitel-ink"><ArrowLeft size={16} aria-hidden="true"/>{feasibilityCopy.steps.back}</button>}
        <Button key="send" type="submit" disabled={status === "sending"}>{status === "sending" ? feasibilityCopy.sending : feasibilityCopy.submit}<ArrowRight size={16} aria-hidden="true"/></Button>
      </>}
      {status === "success" ? <p role="status" className="flex items-center gap-2 text-sm font-medium text-emerald-700"><CheckCircle2 size={17} aria-hidden="true"/>{feasibilityCopy.success}</p> : status === "error" ? <p role="alert" className="text-sm font-medium text-red-700">{feasibilityCopy.error}</p> : null}
    </div>
    {variant2 && <p className="sm:col-span-2 text-xs font-medium text-slate-500">100% Confidential · Fast {RESPONSE_TIME} Response</p>}
  </form>;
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
