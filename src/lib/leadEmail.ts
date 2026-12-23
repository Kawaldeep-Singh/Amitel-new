import { leadEmailLogo } from "@/lib/leadEmailLogo";
import type { LeadPayload } from "@/lib/submitLead";

/* The enquiry email: logo, heading and one plain table. Mail apps ignore most modern CSS, so it uses tables with inline styles. */

const red = "#dc1620";
const ink = "#1a2433";
const muted = "#5b6b82";
const line = "#dfe5ec";
const font = "font-family:Arial,Helvetica,sans-serif;";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
}

export function buildLeadEmail(lead: LeadPayload, title: string) {
  const received = `${new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(new Date())} IST`;
  const phone = `+91 ${lead.phone.slice(0, 5)} ${lead.phone.slice(5)}`;
  const name = lead.name.replace(/\s+/g, " ");
  const subject = `${title} from ${name}`;

  const rows: [label: string, value: string, href?: string][] = [
    ["Name", name],
    ["Phone", phone, `tel:+91${lead.phone}`],
    ["Email", lead.email, `mailto:${lead.email}`],
    ["Company", lead.company],
    ["City", lead.city],
    ["Pincode", lead.pincode || "Not provided"],
    ["Service", lead.product],
    ["Message", lead.message || "Not provided"],
    ["Received", received],
  ];

  const text = [title, "", ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n");

  const rowsHtml = rows.map(([label, value, href], index) => {
    const border = index < rows.length - 1 ? `border-bottom:1px solid ${line};` : "";
    const shown = escapeHtml(value).replace(/\r?\n/g, "<br>");
    return `<tr><td width="76" valign="top" bgcolor="#f7f9fb" style="${font}padding:12px 16px;${border}border-right:1px solid ${line};color:${muted};font-size:14px;line-height:21px;">${label}</td><td valign="top" style="${font}padding:12px 16px;${border}color:${ink};font-size:15px;line-height:21px;word-break:break-word;">${href ? `<a href="${escapeHtml(href)}" style="color:${red};text-decoration:none;">${shown}</a>` : shown}</td></tr>`;
  }).join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#ffffff;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(`${lead.product} | ${lead.company}, ${lead.city} | ${phone}`)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:28px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td style="padding:0 0 20px;"><img src="cid:amitel-logo" width="132" alt="Amitel" style="${font}display:block;width:132px;height:auto;border:0;color:${ink};font-size:22px;font-weight:700;"></td></tr>
<tr><td style="${font}padding:0 0 6px;color:${ink};font-size:20px;line-height:28px;font-weight:700;">${escapeHtml(title)}</td></tr>
<tr><td style="${font}padding:0 0 20px;color:${muted};font-size:15px;line-height:23px;">${escapeHtml(name)} has sent an enquiry for ${escapeHtml(lead.product)}. Reply to this email to answer directly.</td></tr>
<tr><td><table width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${line};border-top:3px solid ${red};">${rowsHtml}</table></td></tr>
</table>
</td></tr></table>
</body>
</html>`;

  return {
    subject,
    text,
    html,
    attachments: [{ filename: "amitel-logo.png", content: Buffer.from(leadEmailLogo, "base64"), contentType: "image/png", cid: "amitel-logo" }],
  };
}
