export type LeadPayload = {
  name: string;
  phone: string;
  email: string;
  company: string;
  city: string;
  pincode?: string;
  product: string;
  message?: string;
  website?: string;
};

export async function submitLead(payload: LeadPayload) {
  /* "npm run dev" has no PHP: the enquiry is only shown in the browser console. */
  if (process.env.NODE_ENV === "development") {
    console.info("Amitel website lead (not sent in development):", payload);
    return { ok: true };
  }
  const response = await fetch("/api/lead.php", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json() as { ok: boolean; error?: string };
  if (!response.ok || !result.ok) throw new Error(result.error || "Could not submit the enquiry.");
  return result;
}
