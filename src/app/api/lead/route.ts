import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";
import { leadApiCopy } from "@/data/home";
import { buildLeadEmail } from "@/lib/leadEmail";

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

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ ok: false, error: leadApiCopy.invalidRequest }, { status: 400 }); }
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: leadApiCopy.invalidFields, fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  /* Only complete enquiries count towards the limit, and never on a developer's machine. */
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const current = requests.get(ip);
  if (process.env.NODE_ENV === "production" && current && now - current.startedAt < windowMs && current.count >= maxRequests) {
    return NextResponse.json({ ok: false, error: leadApiCopy.tooMany }, { status: 429 });
  }
  requests.set(ip, current && now - current.startedAt < windowMs ? { ...current, count: current.count + 1 } : { count: 1, startedAt: now });

  const lead = parsed.data;
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass, LEAD_TO_EMAIL: recipient } = process.env;
  if (!host || !user || !pass || !recipient) {
    /* Mail is not set up. On a developer's machine the enquiry is printed; on the live site the visitor is told it failed, so no enquiry is lost quietly. */
    if (process.env.NODE_ENV === "production") {
      console.error("Amitel lead not sent: SMTP_HOST, SMTP_USER, SMTP_PASS or LEAD_TO_EMAIL is missing.");
      return NextResponse.json({ ok: false, error: leadApiCopy.emailFailure }, { status: 502 });
    }
    console.log("Amitel website lead:", { ...lead, website: undefined });
    return NextResponse.json({ ok: true });
  }

  const port = Number(process.env.SMTP_PORT) || 465;
  try {
    const transport = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
    await transport.sendMail({
      from: process.env.LEAD_FROM_EMAIL || `Amitel Website <${user}>`,
      to: recipient.split(",").map((address) => address.trim()).filter(Boolean),
      replyTo: lead.email,
      ...buildLeadEmail(lead, leadApiCopy.title),
    });
  } catch (error) {
    console.error("Amitel lead email failed:", error);
    return NextResponse.json({ ok: false, error: leadApiCopy.emailFailure }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
