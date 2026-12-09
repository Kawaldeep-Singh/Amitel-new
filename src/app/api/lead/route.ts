import { NextResponse } from "next/server";
import { z } from "zod";
import { leadApiCopy } from "@/data/home";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian phone number."),
  email: z.string().trim().email().max(200),
  company: z.string().trim().min(1).max(150),
  city: z.string().trim().min(1).max(100),
  pincode: z.string().trim().max(10).optional(),
  product: z.string().trim().min(1).max(100),
  message: z.string().trim().max(2000).optional(),
  website: z.string().max(0, "Invalid submission.").optional(),
});

const windowMs = 10 * 60 * 1000;
const maxRequests = 5;
const requests = new Map<string, { count: number; startedAt: number }>();

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const current = requests.get(ip);
  if (current && now - current.startedAt < windowMs && current.count >= maxRequests) {
    return NextResponse.json({ ok: false, error: leadApiCopy.tooMany }, { status: 429 });
  }
  requests.set(ip, current && now - current.startedAt < windowMs ? { ...current, count: current.count + 1 } : { count: 1, startedAt: now });

  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ ok: false, error: leadApiCopy.invalidRequest }, { status: 400 }); }
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: leadApiCopy.invalidFields, fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const lead = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.LEAD_TO_EMAIL;
  if (apiKey && recipient) {
    const details = [
      ["Name", lead.name], ["Phone", lead.phone], ["Email", lead.email], ["Company", lead.company],
      ["City", lead.city], ["Pincode", lead.pincode || "Not provided"], ["Product", lead.product], ["Message", lead.message || "Not provided"],
    ];
    const html = `<h1>New Amitel website enquiry</h1><table>${details.map(([label, value]) => `<tr><th align="left">${label}</th><td>${escapeHtml(value)}</td></tr>`).join("")}</table>`;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: leadApiCopy.fallbackSender, to: [recipient], subject: `${leadApiCopy.subject} from ${lead.name}`, html }),
    });
    if (!response.ok) return NextResponse.json({ ok: false, error: leadApiCopy.emailFailure }, { status: 502 });
  } else {
    console.log("Amitel website lead:", { ...lead, website: undefined });
  }
  return NextResponse.json({ ok: true });
}
