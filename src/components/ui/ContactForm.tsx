import { type FormEvent, useId, useState } from "react";
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { COMPANY_INFO, CONTACT_SERVICE_OPTIONS } from "@/data/companyData";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/utils/cn";

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface ContactFormProps {
  defaultService?: string;
  className?: string;
}

export function ContactForm({ defaultService = "", className }: ContactFormProps) {
  const uid = useId();
  const [form, setForm] = useState<FormState>({
    ...INITIAL_FORM,
    service: defaultService,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_RE.test(values.email.trim())) {
      next.email = "Please enter a valid email address (e.g. name@company.com).";
    }
    if (values.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(values.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = "Please include a brief message (at least 10 characters).";
    }
    return next;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildMailtoHref = (data: FormState) => {
    const subject = data.service
      ? `Inquiry: ${data.service} — ${data.name}`
      : `Project Inquiry — ${data.name}`;
    const bodyLines = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      data.company ? `Company: ${data.company}` : null,
      data.service ? `Service of Interest: ${data.service}` : null,
      "",
      "Message:",
      data.message,
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
  };

  const buildWhatsAppHref = (data: FormState) => {
    const text = `Hello DTactics IT, my name is ${data.name}${
      data.company ? ` (${data.company})` : ""
    }.${data.service ? ` I am interested in ${data.service}.` : ""} ${data.message}`;
    return `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted({ ...form });
  };

  const inputBase =
    "w-full rounded-xl border bg-[#F8FAFC] px-4 py-3 text-sm text-[#101A45] placeholder:text-[#101A45]/45 transition-colors focus:bg-white focus:border-[#159BCB] focus:outline-none focus:ring-2 focus:ring-[#159BCB]/25";

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "rounded-3xl border border-[#101A45]/10 bg-white p-8 sm:p-10 shadow-[0_24px_60px_-24px_rgba(16,26,69,0.16)]",
          className
        )}
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#82B923]/15 text-[#4E7A0A] mb-5">
          <CheckCircle2 size={26} aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#A10F48]">
          Inquiry Ready to Send
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#101A45]/80 leading-relaxed">
          Thank you, <strong className="text-[#101A45]">{submitted.name}</strong>. Your
          details passed validation. Send your pre-filled inquiry directly to our team via
          email at{" "}
          <span className="font-semibold text-[#101A45]">{COMPANY_INFO.email}</span> or
          start an instant conversation on WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <MagneticButton href={buildMailtoHref(submitted)} variant="cyan" size="md">
            <Mail size={17} aria-hidden="true" />
            Open in Email App
          </MagneticButton>
          <MagneticButton
            href={buildWhatsAppHref(submitted)}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="md"
          >
            <MessageCircle size={17} aria-hidden="true" />
            Send via WhatsApp
          </MagneticButton>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(null);
            setForm(INITIAL_FORM);
          }}
          className="mt-6 text-sm font-semibold text-[#0D789E] hover:text-[#A10F48] underline underline-offset-4 transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "rounded-3xl border border-[#101A45]/10 bg-white p-6 sm:p-9 lg:p-10 shadow-[0_24px_60px_-24px_rgba(16,26,69,0.14)]",
        className
      )}
    >
      {hasErrors && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#A10F48]/30 bg-[#A10F48]/5 px-4 py-3 text-sm text-[#7E0B38]"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>Please review and correct the highlighted fields below.</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="block text-sm font-semibold text-[#101A45] mb-1.5"
          >
            Full Name <span className="text-[#A10F48]" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            className={cn(
              inputBase,
              errors.name ? "border-[#A10F48] bg-[#A10F48]/[0.03]" : "border-[#101A45]/15"
            )}
          />
          {errors.name && (
            <p id={`${uid}-name-err`} className="mt-1.5 text-xs font-medium text-[#A10F48]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${uid}-email`}
            className="block text-sm font-semibold text-[#101A45] mb-1.5"
          >
            Email <span className="text-[#A10F48]" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={255}
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className={cn(
              inputBase,
              errors.email ? "border-[#A10F48] bg-[#A10F48]/[0.03]" : "border-[#101A45]/15"
            )}
          />
          {errors.email && (
            <p id={`${uid}-email-err`} className="mt-1.5 text-xs font-medium text-[#A10F48]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${uid}-phone`}
            className="block text-sm font-semibold text-[#101A45] mb-1.5"
          >
            Phone
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="+1 / +91 ..."
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            className={cn(
              inputBase,
              errors.phone ? "border-[#A10F48] bg-[#A10F48]/[0.03]" : "border-[#101A45]/15"
            )}
          />
          {errors.phone && (
            <p id={`${uid}-phone-err`} className="mt-1.5 text-xs font-medium text-[#A10F48]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${uid}-company`}
            className="block text-sm font-semibold text-[#101A45] mb-1.5"
          >
            Company
          </label>
          <input
            id={`${uid}-company`}
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={120}
            placeholder="Organization name"
            value={form.company}
            onChange={(e) => handleChange("company", e.target.value)}
            className={cn(inputBase, "border-[#101A45]/15")}
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`${uid}-service`}
          className="block text-sm font-semibold text-[#101A45] mb-1.5"
        >
          Service Interested In
        </label>
        <select
          id={`${uid}-service`}
          name="service"
          value={form.service}
          onChange={(e) => handleChange("service", e.target.value)}
          className={cn(inputBase, "border-[#101A45]/15")}
        >
          <option value="">Select a service (optional)</option>
          {CONTACT_SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor={`${uid}-message`}
          className="block text-sm font-semibold text-[#101A45] mb-1.5"
        >
          Message <span className="text-[#A10F48]" aria-hidden="true">*</span>
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={4}
          required
          maxLength={1000}
          placeholder="Tell us about your project goals, timeline, and requirements..."
          value={form.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${uid}-message-err` : undefined}
          className={cn(
            inputBase,
            "resize-y min-h-[112px]",
            errors.message ? "border-[#A10F48] bg-[#A10F48]/[0.03]" : "border-[#101A45]/15"
          )}
        />
        {errors.message && (
          <p id={`${uid}-message-err`} className="mt-1.5 text-xs font-medium text-[#A10F48]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <MagneticButton type="submit" variant="cyan" size="lg" className="w-full sm:w-auto">
          <Send size={17} aria-hidden="true" />
          Send Message
        </MagneticButton>
        <p className="text-xs text-[#101A45]/65">
          Direct email:{" "}
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="font-semibold text-[#0D789E] hover:text-[#A10F48] transition-colors"
          >
            {COMPANY_INFO.email}
          </a>
        </p>
      </div>
    </form>
  );
}
