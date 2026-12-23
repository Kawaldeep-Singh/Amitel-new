"use client";

import { Activity, Clock, LayoutDashboard, ShieldCheck, Signal, Smile, TrendingUp, Users, Wifi, Zap } from "lucide-react";
import { ServiceHero } from "@/components/services/ServiceHero";
import { SvcSteps, SvcTiles, SvcWhat, SvcWhy } from "@/components/services/ServiceSections";
import { wifiBenefits, wifiPage, wifiServices, wifiWhat, wifiWhy } from "@/data/services";

/* Managed Office Wi-Fi page (V1), in the order of the client brief. Copy lives in src/data/services.ts. */

/* One icon per line of "Benefits of Managed Wi-Fi", in order. */
export const wifiBenefitIcons = [Wifi, LayoutDashboard, Users, Activity, ShieldCheck, Zap, TrendingUp, Clock, Smile, Signal];

/** The same hero as the other service pages: the red words of the title start the second line. */
export function WifiHero() {
  return <ServiceHero page={wifiPage} photoClass="object-[52%_15%]" />;
}

export function WifiWhat() {
  return <SvcWhat data={wifiWhat} flip />;
}

export function WifiBenefits() {
  return <SvcTiles data={wifiBenefits} icons={wifiBenefitIcons} />;
}

export function WifiServices() {
  return <SvcSteps data={wifiServices} />;
}

export function WifiWhy() {
  return <SvcWhy data={wifiWhy} columns={1} />;
}
