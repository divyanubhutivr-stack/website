import { NextResponse } from "next/server";
import { LEAD_CATEGORIES, isLeadCategory, makeLeadId } from "@/lib/leads";

export const runtime = "nodejs";

const MAX_FILE = 4 * 1024 * 1024; // keep under serverless body limits (~4.5 MB on Vercel)
const ALLOWED_FILE = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid submission." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (form.get("company_website")) return NextResponse.json({ id: "OK" });

  const category = form.get("category");
  if (!isLeadCategory(category)) return NextResponse.json({ error: "Unknown form." }, { status: 400 });

  const fields: Record<string, string> = {};
  let attachment: { filename: string; content: string } | null = null;

  for (const [k, v] of form.entries()) {
    if (k === "category" || k === "company_website") continue;
    if (typeof v === "string") {
      fields[k] = v.trim().slice(0, 4000);
    } else if (v.size > 0) {
      if (v.size > MAX_FILE) return NextResponse.json({ error: "File is larger than 4 MB." }, { status: 400 });
      if (!ALLOWED_FILE.includes(v.type)) return NextResponse.json({ error: "Please upload a PDF or Word document." }, { status: 400 });
      attachment = { filename: v.name, content: Buffer.from(await v.arrayBuffer()).toString("base64") };
    }
  }

  if (!fields.name || !(fields.phone || fields.email)) {
    return NextResponse.json({ error: "Please add your name and a phone number or email." }, { status: 400 });
  }
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 });
  }
  if (fields.phone && fields.phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Please enter a valid mobile number." }, { status: 400 });
  }

  if (category === "jv" && !(Number(fields.locations) >= 5)) {
    return NextResponse.json({ error: "Joint ventures require a commitment of 5 or more locations." }, { status: 400 });
  }

  const meta = LEAD_CATEGORIES[category];
  const id = makeLeadId(category);
  const lead = {
    id,
    category,
    categoryLabel: meta.label,
    team: meta.team,
    submittedAt: new Date().toISOString(),
    page: req.headers.get("referer"),
    fields,
    hasAttachment: Boolean(attachment),
  };

  const to = process.env[meta.env] || process.env.LEADS_EMAIL_GENERAL;
  const tasks: Promise<unknown>[] = [];

  // 1) CRM webhook
  if (process.env.CRM_WEBHOOK_URL) {
    tasks.push(
      fetch(process.env.CRM_WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead) })
    );
  }

  // 2) Team inbox via Resend
  if (process.env.RESEND_API_KEY && to) {
    const rows = Object.entries(fields)
      .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666">${esc(k)}</td><td style="padding:6px 12px">${esc(v)}</td></tr>`)
      .join("");
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEADS_FROM_EMAIL || "Divyanubhuti Website <onboarding@resend.dev>",
          to: [to],
          reply_to: fields.email || undefined,
          subject: `[${meta.team}] ${meta.label} — ${fields.name} (${id})`,
          html: `<h2>${esc(meta.label)}</h2><p>Reference <b>${id}</b></p><table>${rows}</table>`,
          attachments: attachment ? [attachment] : undefined,
        }),
      })
    );
  }

  const results = await Promise.allSettled(tasks);
  const failed = results.filter((r) => r.status === "rejected" || (r.status === "fulfilled" && r.value instanceof Response && !r.value.ok));
  if (tasks.length === 0) console.info("[lead] (no delivery configured)", JSON.stringify(lead));
  if (failed.length) console.error("[lead] delivery failed", id, failed);
  if (tasks.length > 0 && failed.length === tasks.length) {
    return NextResponse.json({ error: "We couldn't send this right now. Please call or email us instead." }, { status: 502 });
  }

  return NextResponse.json({ id, team: meta.team });
}
