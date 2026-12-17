"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { contact, feasibilityCopy, getRecommendedPlanForEmployees, plansCopy, RESPONSE_TIME } from "@/data/home";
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
export function LeadForm({ variant2 = false, className, product: defaultProduct = feasibilityCopy.products[0] }: { variant2?: boolean; className?: string; product?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues: { pincode: "", website: "", product: defaultProduct } });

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

  const submit = handleSubmit(async (values) => {
    setStatus("sending");
    try { await submitLead(values); setStatus("success"); }
    catch { setStatus("error"); }
  });
  const fieldClass = "mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-base text-amitel-ink outline-none transition placeholder:text-slate-400 focus:border-amitel-red focus:ring-2 focus:ring-amitel-red/15";

  return <form onSubmit={submit} className={cn("relative grid gap-4 sm:grid-cols-2", className)} noValidate>
    <div className="absolute -left-[10000px] top-auto size-px overflow-hidden"><label htmlFor="website">Website</label><input id="website" tabIndex={-1} autoComplete="off" {...register("website")}/></div>
    {([
      ["name", feasibilityCopy.labels.name, "text"], ["phone", feasibilityCopy.labels.phone, "tel"], ["email", feasibilityCopy.labels.email, "email"], ["company", feasibilityCopy.labels.company, "text"], ["city", feasibilityCopy.labels.city, "text"], ["pincode", feasibilityCopy.labels.pincode, "text"],
    ] as const).map(([field, label, type]) => <div key={field}>
      <label htmlFor={field} className="text-sm font-semibold text-slate-700">{label}</label>
      <input id={field} type={type} inputMode={field === "phone" || field === "pincode" ? "numeric" : undefined} autoComplete={field === "name" ? "name" : field === "email" ? "email" : field === "phone" ? "tel" : undefined} maxLength={field === "phone" ? 10 : field === "pincode" ? 6 : undefined} placeholder={field === "phone" ? feasibilityCopy.phonePlaceholder : undefined} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `${field}-error` : undefined} className={fieldClass} {...register(field)} />
      {errors[field] && <p id={`${field}-error`} className="mt-1 text-sm text-red-700">{errors[field]?.message}</p>}
    </div>)}
    <div className="sm:col-span-2"><label htmlFor="product" className="text-sm font-semibold text-slate-700">{feasibilityCopy.labels.product}</label><select id="product" className={fieldClass} {...register("product")}>{feasibilityCopy.products.map((product) => <option key={product}>{product}</option>)}</select>{errors.product && <p className="mt-1 text-sm text-red-700">{errors.product.message}</p>}</div>
    <div className="sm:col-span-2"><label htmlFor="message" className="text-sm font-semibold text-slate-700">{feasibilityCopy.labels.message}</label><textarea id="message" rows={3} className={`${fieldClass} resize-y`} {...register("message")} /></div>
    <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-1">
      <Button type="submit" disabled={status === "sending"}>{status === "sending" ? feasibilityCopy.sending : feasibilityCopy.submit}<ArrowRight size={16} aria-hidden="true"/></Button>
      {status === "success" ? <p role="status" className="flex items-center gap-2 text-sm font-medium text-emerald-700"><CheckCircle2 size={17} aria-hidden="true"/>{feasibilityCopy.success}</p> : status === "error" ? <p role="alert" className="text-sm font-medium text-red-700">{feasibilityCopy.error}</p> : null}
    </div>
    {variant2 && <p className="sm:col-span-2 text-xs font-medium text-slate-500">100% Confidential · Fast {RESPONSE_TIME} Response</p>}
  </form>;
}

export function FeasibilityForm({ variant2 = false, className, product }: { variant2?: boolean; className?: string; product?: string } = {}) {
  return <section id="feasibility" className={cn("section-gap", variant2 ? "bg-white" : "bg-amitel-bg", className)}>
    <Container>
      <div className="grid grid-cols-12 items-start gap-6 lg:gap-8">
        <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-32"><SectionHeader eyebrow={variant2 ? "Get connected" : undefined} title={variant2 ? "Get your business online with dedicated internet" : feasibilityCopy.title} accent="Connect" description={feasibilityCopy.description} />
          {variant2 ? <>
            <div className="mt-7 grid gap-2">{["Free feasibility check", `Quote within ${RESPONSE_TIME}`, "No data cap"].map((benefit) => <p key={benefit} className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm">{benefit}</p>)}</div>
            <div className="mt-5 flex flex-wrap gap-3"><Button href={contact.phoneHref} variant="secondary">Call us</Button><Button href={contact.whatsapp} variant="ghost">WhatsApp</Button></div>
          </> : <div className="mt-8 rounded-2xl bg-amitel-ink p-6 text-white"><p className="t-label text-red-300">{feasibilityCopy.companyName}</p><p className="t-small mt-2 text-slate-300">{contact.address}</p><a href={contact.phoneHref} className="t-h4 mt-4 inline-block text-white">{contact.phoneDisplay}</a></div>}
        </div>
        <LeadForm variant2={variant2} product={product} className={`col-span-12 rounded-2xl border border-slate-200/80 ${variant2 ? "bg-amitel-bg" : "bg-white"} p-5 shadow-sm sm:p-8 lg:col-span-7`} />
      </div>
    </Container>
  </section>;
}
