"use client";

import { Activity, ArrowUpDown, ChartColumn, Gauge, Headset, HeartPulse, PhoneForwarded, ShieldCheck, Users, Zap } from "lucide-react";
import { ServiceHero } from "@/components/services/ServiceHero";
import { SvcTiles, SvcWhatCentered, SvcWhyGrid } from "@/components/services/ServiceSections";
import { managedBenefits, managedPage, managedWhat, managedWhy } from "@/data/services";

/* Managed Internet Leased Line page (V1), in the order of the client brief. Copy lives in src/data/services.ts. */

/* One icon per line of "Key Benefits & Services", in order. */
export const managedBenefitIcons = [Activity, Zap, Gauge, ArrowUpDown, ShieldCheck, PhoneForwarded, HeartPulse, ChartColumn, Headset, Users];

export function ManagedHero() {
  return <ServiceHero page={managedPage} photoClass="object-[57%_45%]" />;
}

export function ManagedWhat() {
  return <SvcWhatCentered data={managedWhat} icons={[Activity, Headset]} />;
}

/** "Your Leased Line. Our Expertise.": the title and text of the brief, then its ten benefits and services as tiles. */
export function ManagedBenefits() {
  return <SvcTiles data={managedBenefits} icons={managedBenefitIcons} dark />;
}

export function ManagedWhy() {
  return <SvcWhyGrid data={managedWhy} />;
}
