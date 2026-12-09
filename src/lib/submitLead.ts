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
  const response = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json() as { ok: boolean; error?: string };
  if (!response.ok || !result.ok) throw new Error(result.error || "Could not submit the enquiry.");
  return result;
}
