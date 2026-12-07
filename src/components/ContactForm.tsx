"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { getWhatsAppLink } from "@/lib/whatsapp";

const fieldClassName =
  "mt-1.5 block min-h-11 w-full rounded-xl border border-hairline bg-white px-4 py-2.5 text-base text-navy placeholder:text-muted/60";

/**
 * The site is static, so there is no server to post to. The form builds the WhatsApp message instead,
 * which is also how the clinic takes enquiries; nothing leaves the visitor's device until they send it.
 */
export function ContactForm() {
  const { t } = useLanguage();
  const form = t.contact.form;
  const [treatment, setTreatment] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const note = String(data.get("note") ?? "").trim();

    const lines = [
      form.messageIntro,
      `${form.nameLabel}: ${name}`,
      `${form.phoneLabel}: ${phone}`,
      `${form.treatmentLabel}: ${treatment || form.treatmentUnsure}`,
    ];
    if (note) lines.push(`${form.noteLabel}: ${note}`);

    window.open(getWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  const options = [...t.treatments.items.map((item) => item.title), ...t.materials.items.map((item) => item.title)];

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 text-start">
      <h3 className="font-serif text-xl font-semibold text-navy">{form.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-muted">{form.text}</p>

      <div className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-navy">
          {form.nameLabel}
          <input type="text" name="name" required autoComplete="name" className={fieldClassName} />
        </label>
        <label className="block text-sm font-medium text-navy">
          {form.phoneLabel}
          <input
            type="tel"
            name="phone"
            required
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            className={`${fieldClassName} text-start`}
          />
        </label>
        <label className="block text-sm font-medium text-navy">
          {form.treatmentLabel}
          <select
            name="treatment"
            value={treatment}
            onChange={(event) => setTreatment(event.target.value)}
            className={fieldClassName}
          >
            <option value="">{form.treatmentUnsure}</option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-navy">
          {form.noteLabel} <span className="font-normal text-muted">({form.optional})</span>
          <textarea name="note" rows={3} className={fieldClassName} />
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-navy px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-sage-ink"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        {form.submit}
      </button>
      <p className="mt-3 text-xs text-muted">{form.privacy}</p>
    </form>
  );
}
