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

export function FeasibilityForm({ variant2 = false }: { variant2?: boolean } = {}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues: { pincode: "", website: "", product: feasibilityCopy.products[0] } });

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
  const fieldClass = "mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-amitel-ink outline-none transition placeholder:text-slate-400 focus:border-amitel-red focus:ring-2 focus:ring-amitel-red/15";

  return <section id="feasibility" className={`${variant2 ? "bg-white" : "bg-amitel-bg"} py-16 sm:py-20 lg:py-24`}>
    <Container>
      <div className="grid grid-cols-12 items-start gap-6 lg:gap-8">
        <div className="col-span-12 lg:col-span-5 lg:sticky lg:top-32"><SectionHeader eyebrow={variant2 ? "Get connected" : undefined} title={variant2 ? "Get your business online with dedicated internet" : feasibilityCopy.title} description={feasibilityCopy.description} />
          {variant2 ? <>
            <div className="mt-7 grid gap-2">{["Free feasibility check", `Quote within ${RESPONSE_TIME}`, "No data cap"].map((benefit) => <p key={benefit} className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur-sm">{benefit}</p>)}</div>
            <div className="mt-5 flex flex-wrap gap-3"><Button href={contact.phoneHref} variant="secondary">Call us</Button><Button href={contact.whatsapp} variant="ghost">WhatsApp</Button></div>
          </> : <div className="mt-8 rounded-2xl bg-amitel-ink p-6 text-white"><p className="text-xs font-bold uppercase tracking-[.17em] text-red-300">{feasibilityCopy.companyName}</p><p className="mt-3 text-sm leading-6 text-slate-300">{contact.address}</p><a href={contact.phoneHref} className="mt-4 inline-block text-sm font-semibold text-white">{contact.phoneDisplay}</a></div>}
        </div>
        <form onSubmit={submit} className={`col-span-12 grid gap-4 rounded-2xl border border-slate-200/80 ${variant2 ? "bg-amitel-bg" : "bg-white"} p-5 shadow-sm sm:grid-cols-2 sm:p-8 lg:col-span-7`} noValidate>
          <div className="absolute -left-[10000px] top-auto size-px overflow-hidden"><label htmlFor="website">Website</label><input id="website" tabIndex={-1} autoComplete="off" {...register("website")}/></div>
          {([
            ["name", feasibilityCopy.labels.name, "text"], ["phone", feasibilityCopy.labels.phone, "tel"], ["email", feasibilityCopy.labels.email, "email"], ["company", feasibilityCopy.labels.company, "text"], ["city", feasibilityCopy.labels.city, "text"], ["pincode", feasibilityCopy.labels.pincode, "text"],
          ] as const).map(([field, label, type]) => <div key={field}>
            <label htmlFor={field} className="text-xs font-bold text-slate-700">{label}</label>
            <input id={field} type={type} inputMode={field === "phone" || field === "pincode" ? "numeric" : undefined} autoComplete={field === "name" ? "name" : field === "email" ? "email" : field === "phone" ? "tel" : undefined} maxLength={field === "phone" ? 10 : field === "pincode" ? 6 : undefined} placeholder={field === "phone" ? feasibilityCopy.phonePlaceholder : undefined} className={fieldClass} {...register(field)} />
            {errors[field] && <p className="mt-1 text-xs text-red-700">{errors[field]?.message}</p>}
          </div>)}
          <div className="sm:col-span-2"><label htmlFor="product" className="text-xs font-bold text-slate-700">{feasibilityCopy.labels.product}</label><select id="product" className={fieldClass} {...register("product")}>{feasibilityCopy.products.map((product) => <option key={product}>{product}</option>)}</select>{errors.product && <p className="mt-1 text-xs text-red-700">{errors.product.message}</p>}</div>
          <div className="sm:col-span-2"><label htmlFor="message" className="text-xs font-bold text-slate-700">{feasibilityCopy.labels.message}</label><textarea id="message" rows={4} className={`${fieldClass} resize-y`} {...register("message")} /></div>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-1">
            <Button type="submit" disabled={status === "sending"}>{status === "sending" ? feasibilityCopy.sending : feasibilityCopy.submit}<ArrowRight size={16} aria-hidden="true"/></Button>
            {status === "success" ? <p role="status" className="flex items-center gap-2 text-sm font-medium text-emerald-700"><CheckCircle2 size={17} aria-hidden="true"/>{feasibilityCopy.success}</p> : status === "error" ? <p role="alert" className="text-sm font-medium text-red-700">{feasibilityCopy.error}</p> : null}
          </div>
          {variant2 && <p className="sm:col-span-2 text-xs font-medium text-slate-500">100% Confidential · Fast {RESPONSE_TIME} Response</p>}
        </form>
      </div>
    </Container>
  </section>;
}


