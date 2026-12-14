"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Upload } from "lucide-react";
import type { LeadCategory } from "@/lib/leads";
import { LEAD_CATEGORIES } from "@/lib/leads";

import type { Field } from "@/lib/fields";

type Props = {
  category: LeadCategory;
  fields: Field[];
  submitLabel?: string;
  defaults?: Record<string, string>;
  hidden?: Record<string, string>;
  successTitle?: string;
  successBody?: string;
  dark?: boolean;
};

export function LeadForm({ category, fields, submitLabel = "Submit", defaults = {}, hidden = {}, successTitle, successBody, dark }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [leadId, setLeadId] = useState("");
  const [fileName, setFileName] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/leads", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");
      setLeadId(json.id);
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className={`rounded-3xl p-8 text-center ${dark ? "bg-white/5 text-white" : "bg-plum-50 text-ink"}`} role="status">
        <CheckCircle2 className="mx-auto text-saffron-500" size={44} />
        <h3 className="mt-4 text-xl font-semibold">{successTitle || "Thank you — we've received it."}</h3>
        <p className={`mt-2 text-sm ${dark ? "text-white/70" : "text-ink/70"}`}>
          {successBody || `Our ${LEAD_CATEGORIES[category].team} team will get back to you shortly.`}
        </p>
        <p className="mt-5 inline-block rounded-full bg-white px-4 py-2 font-mono text-sm font-semibold text-plum-600">Reference: {leadId}</p>
      </div>
    );
  }

  const labelCls = `label ${dark ? "!text-white/60" : ""}`;
  const fieldCls = `field ${dark ? "!border-white/15 !bg-white/5 !text-white placeholder:!text-white/35" : ""}`;

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" encType="multipart/form-data">
      <input type="hidden" name="category" value={category} />
      {Object.entries(hidden).map(([k, v]) => (
        <input key={k} type="hidden" name={k} value={v} />
      ))}
      {/* honeypot */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      {fields.map((f) => {
        const id = `${category}-${f.name}`;
        const span = f.span === 2 || f.type === "textarea" || f.type === "file" ? "sm:col-span-2" : "";
        return (
          <div key={f.name} className={span}>
            <label htmlFor={id} className={labelCls}>
              {f.label}
              {f.required && <span className="text-saffron-500"> *</span>}
            </label>
            {f.type === "select" ? (
              <select id={id} name={f.name} required={f.required} defaultValue={defaults[f.name] ?? ""} className={fieldCls}>
                <option value="" disabled>Select…</option>
                {f.options?.map((o) => <option key={o} value={o} className="text-ink">{o}</option>)}
              </select>
            ) : f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={f.required} rows={4} placeholder={f.placeholder} defaultValue={defaults[f.name]} className={fieldCls} />
            ) : f.type === "file" ? (
              <label htmlFor={id} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed px-4 py-4 text-sm transition ${dark ? "border-white/20 text-white/70 hover:border-saffron-400" : "border-plum-200 bg-white text-ink/60 hover:border-saffron-400"}`}>
                <Upload size={18} className="text-saffron-500" />
                <span className="truncate">{fileName || f.placeholder || "Choose a file"}</span>
                <input id={id} name={f.name} type="file" accept={f.accept} required={f.required} className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name || "")} />
              </label>
            ) : (
              <input id={id} name={f.name} type={f.type || "text"} required={f.required} placeholder={f.placeholder} min={f.min} defaultValue={defaults[f.name]} className={fieldCls} />
            )}
          </div>
        );
      })}

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={state === "sending"} className="btn-primary min-w-44 disabled:opacity-70">
          {state === "sending" ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : submitLabel}
        </button>
        <p className={`text-xs ${dark ? "text-white/50" : "text-ink/50"}`}>Routed to: {LEAD_CATEGORIES[category].team}</p>
        {state === "error" && <p className="w-full text-sm text-red-600" role="alert">{error}</p>}
      </div>
    </form>
  );
}
