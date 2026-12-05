"use client";

import { useState } from "react";
import { packages } from "@/content/site";
import { waLink } from "@/lib/links";
import { WhatsApp } from "./icons";

type Field = "name" | "phone" | "area";
const required: Record<Field, string> = {
  name: "Enter your name.",
  phone: "Enter a 10-digit phone number.",
  area: "Enter your area so we know where to come.",
};

const input =
  "mt-1 block w-full rounded-2xl border border-ink/15 bg-rinse/60 px-4 py-3 text-base outline-none transition focus:border-splash focus:bg-white focus:ring-4 focus:ring-lilac aria-[invalid=true]:border-red-600";

export function BookingForm() {
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const next: Partial<Record<Field, string>> = {};
    if (!v("name")) next.name = required.name;
    if (v("phone").replace(/\D/g, "").length < 10) next.phone = required.phone;
    if (!v("area")) next.area = required.area;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      e.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const lines = [
      "Hi Splash, I'd like to book a wash.",
      `Name: ${v("name")}`,
      `Phone: ${v("phone")}`,
      `Area: ${v("area")}`,
      v("car") && `Car: ${v("car")}`,
      v("package") && `Package: ${v("package")}`,
      v("date") && `Preferred date: ${v("date")}`,
      v("time") && `Preferred time: ${v("time")}`,
      v("notes") && `Notes: ${v("notes")}`,
    ].filter(Boolean);
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  }

  const err = (k: Field) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1 text-sm font-semibold text-red-700">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form onSubmit={submit} noValidate className="rounded-[1.75rem] border border-white bg-white/85 p-6 shadow-[0_10px_30px_rgba(35,31,64,0.07)] sm:p-8">
      <h2 className="heading text-2xl">Booking enquiry</h2>
      <p className="mt-1 text-ink-soft">This opens WhatsApp with your details filled in. Send it and we&apos;ll confirm a time.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="block font-semibold">
          Your name
          <input name="name" autoComplete="name" className={input} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
          {err("name")}
        </label>
        <label className="block font-semibold">
          Phone number
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={input} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
          {err("phone")}
        </label>
        <label className="block font-semibold sm:col-span-2">
          Area or address
          <input name="area" autoComplete="street-address" className={input} aria-invalid={!!errors.area} aria-describedby={errors.area ? "area-error" : undefined} />
          {err("area")}
        </label>
        <label className="block font-semibold">
          Car make and model <span className="font-normal text-ink-soft">(optional)</span>
          <input name="car" placeholder="e.g. Maruti Swift" className={input} />
        </label>
        <label className="block font-semibold">
          Package <span className="font-normal text-ink-soft">(optional)</span>
          <select name="package" className={input} defaultValue="">
            <option value="">Not sure yet</option>
            {packages.map((p) => (
              <option key={p.id}>{p.name}</option>
            ))}
          </select>
        </label>
        <label className="block font-semibold">
          Preferred date <span className="font-normal text-ink-soft">(optional)</span>
          <input name="date" type="date" className={input} />
        </label>
        <label className="block font-semibold">
          Preferred time <span className="font-normal text-ink-soft">(optional)</span>
          <select name="time" className={input} defaultValue="">
            <option value="">Any time</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>
        </label>
        <label className="block font-semibold sm:col-span-2">
          Anything we should know? <span className="font-normal text-ink-soft">(optional)</span>
          <textarea name="notes" rows={3} className={input} placeholder="Parking spot, pet hair, stains..." />
        </label>
      </div>
      <button type="submit" className="btn btn-wax mt-6 w-full sm:w-auto">
        <WhatsApp className="h-5 w-5" />
        Send on WhatsApp
      </button>
      <p role="status" className="mt-3 text-ink-soft">
        {sent && "WhatsApp opened in a new tab. Press send there to finish booking."}
      </p>
    </form>
  );
}
