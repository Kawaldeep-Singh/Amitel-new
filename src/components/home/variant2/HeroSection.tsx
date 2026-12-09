"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { contact, UPTIME_SLA } from "@/data/home";
import { scrollWithLenis } from "@/lib/smoothScroll";
import { IsoCityScene } from "./IsoCityScene";

export function HeroSection() {
  const [pincode, setPincode] = useState("");
  const [error, setError] = useState("");
  const checkPincode = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(pincode)) { setError("Enter a valid 6-digit pincode."); return; }
    setError("");
    window.dispatchEvent(new CustomEvent("amitel:prefill", { detail: { pincode } }));
    scrollWithLenis("#feasibility", { offset: -96 });
  };
  return (
    <section id="hero" className="bg-blueprint relative overflow-hidden pb-16 pt-10 lg:pb-24 lg:pt-14">
      <Container className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-amitel-navy shadow-sm"><span className="size-2 rounded-full bg-emerald-500" />Delhi NCR&apos;s dedicated internet partner</p>
          <h1 className="mt-6 max-w-lg font-display text-4xl font-bold leading-[1.1] tracking-tight text-amitel-navy lg:text-5xl">The shortest path from <span className="text-amitel-red">your office</span> to the internet</h1>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-600 lg:text-lg">Dedicated fiber, symmetric bandwidth and 24/7 support for businesses across Delhi NCR.</p>
          <ul className="mt-6 grid gap-2 text-sm font-medium text-amitel-navy">
            {["Symmetric dedicated bandwidth", `${UPTIME_SLA} uptime SLA`, "24/7 support team"].map((item) => <li key={item} className="flex items-center gap-2"><Check className="size-4 rounded-full bg-emerald-100 p-0.5 text-emerald-700" aria-hidden="true" />{item}</li>)}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3"><Button href="#feasibility">Get a Free Quote<ArrowRight size={16} /></Button><Button href={contact.phoneHref} variant="secondary" className="border border-slate-200">{`Call ${contact.phoneDisplay}`}</Button></div>
          <form onSubmit={checkPincode} className="mt-7 flex max-w-md items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
            <MapPin className="ml-2 size-4 shrink-0 text-amitel-red" aria-hidden="true" />
            <label htmlFor="v2-pincode" className="sr-only">Enter pincode to check feasibility</label>
            <input id="v2-pincode" inputMode="numeric" maxLength={6} value={pincode} onChange={(event) => setPincode(event.target.value)} placeholder="Enter pincode to check feasibility" className="min-w-0 flex-1 bg-transparent px-1 text-sm text-amitel-ink outline-none placeholder:text-xs sm:placeholder:text-sm" />
            <button type="submit" className="rounded-lg bg-amitel-red px-3 py-2.5 text-xs font-semibold text-white hover:bg-amitel-red-dark sm:px-4 sm:text-sm">Check</button>
          </form>
          {error && <p role="alert" className="mt-2 text-xs font-medium text-red-700">{error}</p>}
        </div>
        <div className="lg:col-span-7"><IsoCityScene /></div>
      </Container>
    </section>
  );
}
