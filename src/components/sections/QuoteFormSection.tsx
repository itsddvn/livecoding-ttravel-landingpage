import { MessageCircle, Send } from "lucide-react";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { localize, options, type ContactChannel } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { buildLeadMessage, getPublicConfig, openChatWithLead, type LeadFormData } from "../../lib/lead";
import { trackEvent } from "../../lib/tracking";
import { Button, ButtonLink } from "../ui/Button";
import { Section } from "../ui/Section";

type Errors = Partial<Record<keyof LeadFormData, string>>;

const initialForm: LeadFormData = {
  fullName: "",
  phone: "",
  destination: "",
  guests: "",
  travelTime: "",
  groupType: "",
  channel: "facebook",
};

export function QuoteFormSection() {
  const { language, t } = useI18n();
  const [form, setForm] = useState<LeadFormData>(initialForm);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { facebookUrl, zaloUrl } = getPublicConfig();

  const destinationOptions = useMemo(() => options.destinations.map((item) => localize(item, language)), [language]);

  function update<K extends keyof LeadFormData>(key: K, value: LeadFormData[K]) {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate() {
    const nextErrors: Errors = {};
    if (!form.fullName.trim()) nextErrors.fullName = t.form.errors.required;
    if (!form.phone.trim()) nextErrors.phone = t.form.errors.required;
    if (form.phone.trim() && !/^[+\d\s().-]{8,}$/.test(form.phone.trim())) nextErrors.phone = t.form.errors.phone;
    if (!form.destination) nextErrors.destination = t.form.errors.required;
    if (!form.guests.trim()) nextErrors.guests = t.form.errors.required;
    if (form.guests.trim() && Number(form.guests) <= 0) nextErrors.guests = t.form.errors.guests;
    if (!form.travelTime.trim()) nextErrors.travelTime = t.form.errors.required;
    if (!form.groupType) nextErrors.groupType = t.form.errors.required;
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const leadMessage = buildLeadMessage(form, language);
    setMessage(leadMessage);
    trackEvent("LeadFormSubmit", { destination: form.destination, groupType: form.groupType, channel: form.channel });
    window.setTimeout(() => {
      openChatWithLead(form.channel, leadMessage);
      setSubmitting(false);
    }, 150);
  }

  return (
    <Section id="quote" tone="dark">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="text-sm font-extrabold uppercase text-brand-yellow">{t.form.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">{t.form.title}</h2>
          <p className="mt-5 text-lg font-medium leading-8 text-white/75">{t.form.description}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <ButtonLink href={facebookUrl} target="_blank" rel="noopener noreferrer" variant="secondary" onClick={() => trackEvent("ClickQuoteFacebook")}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.cta.facebook}
            </ButtonLink>
            <ButtonLink href={zaloUrl} target="_blank" rel="noopener noreferrer" variant="primary" onClick={() => trackEvent("ClickQuoteZalo")}>
              {t.cta.zalo}
            </ButtonLink>
          </div>
        </div>

        <div className="rounded-lg bg-white p-4 text-brand-ink shadow-soft sm:p-6">
          <form className="grid gap-4" onSubmit={submit} noValidate>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t.form.fullName} error={errors.fullName}>
                <input value={form.fullName} onChange={(event) => update("fullName", event.target.value)} className="input" autoComplete="name" />
              </Field>
              <Field label={t.form.phone} error={errors.phone}>
                <input value={form.phone} onChange={(event) => update("phone", event.target.value)} className="input" autoComplete="tel" inputMode="tel" />
              </Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t.form.destination} error={errors.destination}>
                <select value={form.destination} onChange={(event) => update("destination", event.target.value)} className="input">
                  <option value="">{t.form.selectPlaceholder}</option>
                  {destinationOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t.form.guests} error={errors.guests}>
                <input value={form.guests} onChange={(event) => update("guests", event.target.value)} className="input" inputMode="numeric" />
              </Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t.form.travelTime} error={errors.travelTime}>
                <input value={form.travelTime} onChange={(event) => update("travelTime", event.target.value)} className="input" placeholder={language === "vi" ? "Ví dụ: tháng 8/2026" : "Example: August 2026"} />
              </Field>
              <Field label={t.form.groupType} error={errors.groupType}>
                <select value={form.groupType} onChange={(event) => update("groupType", event.target.value as LeadFormData["groupType"])} className="input">
                  <option value="">{t.form.selectPlaceholder}</option>
                  {options.groupTypes.map((option) => (
                    <option key={option.value} value={option.value}>
                      {localize(option.label, language)}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label={t.form.channel}>
              <div className="grid gap-2 sm:grid-cols-2">
                {options.channels.map((option) => (
                  <label key={option.value} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm font-bold transition ${form.channel === option.value ? "border-brand-orange bg-orange-50" : "border-slate-200 hover:bg-brand-cloud"}`}>
                    <input type="radio" name="channel" checked={form.channel === option.value} onChange={() => update("channel", option.value as ContactChannel)} />
                    {localize(option.label, language)}
                  </label>
                ))}
              </div>
            </Field>
            <p className="text-xs font-medium leading-5 text-slate-600">{t.form.privacy}</p>
            <Button type="submit" disabled={submitting} className="w-full">
              <Send className="h-4 w-4" aria-hidden="true" />
              {submitting ? t.form.submitting : t.form.submit}
            </Button>
          </form>

          {message && (
            <div className="mt-5 rounded-lg border border-teal-100 bg-brand-sand p-4" aria-live="polite">
              <h3 className="font-extrabold">{t.form.fallbackTitle}</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-700">{t.form.fallbackCopy}</p>
              <textarea className="mt-3 min-h-44 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-6" readOnly value={message} />
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-extrabold text-brand-ink">
      {label}
      {children}
      {error && <span className="text-sm font-semibold text-red-700">{error}</span>}
    </label>
  );
}
