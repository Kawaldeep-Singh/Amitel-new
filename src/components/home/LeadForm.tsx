"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { feasibilityCopy, getRecommendedPlanForEmployees, plansCopy, RESPONSE_TIME } from "@/data/home";
import { submitLead } from "@/lib/submitLead";
import { cn } from "@/lib/utils";

/* The form with its validation library. It is loaded on demand: use LeadForm from FeasibilityForm.tsx, not this file. */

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

/** autoFocus: put the cursor in the first field as soon as the form is there (the pop-up). */
export type LeadFormProps = { variant2?: boolean; className?: string; product?: string; idPrefix?: string; steps?: boolean; bandwidth?: string; autoFocus?: boolean };

export function LeadForm({ variant2 = false, className, product: defaultProduct = feasibilityCopy.products[0], idPrefix = "", steps = false, bandwidth, autoFocus = false }: LeadFormProps) {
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

  useEffect(() => { if (autoFocus) setFocus("name"); }, [autoFocus, setFocus]);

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
