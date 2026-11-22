import { useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BUSINESS, SERVICES, mailLink, mapsLink, telLink, whatsappLink } from "@/lib/data";

type FormState = {
  name: string;
  phone: string;
  service: string;
  location: string;
  message: string;
  website: string; // honeypot — must stay empty
};

type Errors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = { name: "", phone: "", service: "", location: "", message: "", website: "" };

function sanitise(value: string) {
  return value.trim().replace(/\s+/g, " ").slice(0, 500);
}

function validate(state: FormState): Errors {
  const errors: Errors = {};
  const name = sanitise(state.name);
  const phone = state.phone.replace(/[\s-]/g, "");
  if (!name || name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  if (!state.service) errors.service = "Please choose a service.";
  if (state.message && state.message.length > 500) errors.message = "Please keep your message under 500 characters.";
  return errors;
}

export default function EnquiryContact() {
  const [state, setState] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setState((s) => ({ ...s, [key]: value }));
    if (touched) setErrors(validate({ ...state, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    // Honeypot: bots fill this field — silently ignore
    if (state.website) return;

    const errs = validate(state);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const name = sanitise(state.name);
    const phone = sanitise(state.phone);
    const service = state.service;
    const location = sanitise(state.location);
    const message = sanitise(state.message);

    const lines = [
      "Hello Shuddhi Pro Care, I would like a quotation.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service required: ${service}`,
      location ? `Location / area: ${location}` : null,
      message ? `Details: ${message}` : null,
    ].filter(Boolean);

    const url = whatsappLink(lines.join("\n"));
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputCls = (hasError?: string) =>
    `w-full rounded-lg border bg-white px-3.5 py-3 text-[15px] text-[#12211f] placeholder:text-[#8a9a96] ${
      hasError ? "border-red-500" : "border-[#d8d2c2] hover:border-[#b9b09a] focus:border-[#0f766e]"
    }`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-[#e3ddd0] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal max-w-2xl">
          <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0f766e]">
            <span className="h-px w-8 bg-[#0f766e]" aria-hidden="true" />
            Contact &amp; enquiry
          </p>
          <h2 id="contact-heading" className="mt-4 font-serif text-[32px] font-semibold leading-tight tracking-tight text-[#0c3b3b] sm:text-[40px]">
            Request a quotation.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#41534f]">
            Fill in the short form below and we will open WhatsApp with your enquiry ready to send.
            Prefer to talk? Call or email us directly — we are available 24 hours.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Contact details */}
          <div className="reveal space-y-4">
            <div className="rounded-xl border border-[#e3ddd0] bg-[#faf9f6] p-5">
              <h3 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-[#0c3b3b]">
                <Phone className="h-4.5 w-4.5 text-[#0f766e]" aria-hidden="true" />
                Phone
              </h3>
              <ul className="mt-3 space-y-2">
                {BUSINESS.phones.map((n, i) => (
                  <li key={n}>
                    <a href={telLink(n)} className="text-[16px] font-semibold text-[#0c3b3b] underline-offset-4 hover:underline">
                      {BUSINESS.phoneDisplay[i]}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[13.5px] text-[#5b6b68]">Tap to call. Available 24 hours.</p>
            </div>

            <div className="rounded-xl border border-[#e3ddd0] bg-[#faf9f6] p-5">
              <h3 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-[#0c3b3b]">
                <MessageCircle className="h-4.5 w-4.5 text-[#0f766e]" aria-hidden="true" />
                WhatsApp
              </h3>
              <p className="mt-2 text-[16px] font-semibold text-[#0c3b3b]">{BUSINESS.whatsappDisplay}</p>
              <a
                href={whatsappLink("Hello Shuddhi Pro Care, I would like a quotation for cleaning services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0f766e] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0c3b3b]"
              >
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-xl border border-[#e3ddd0] bg-[#faf9f6] p-5">
              <h3 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-[#0c3b3b]">
                <Mail className="h-4.5 w-4.5 text-[#0f766e]" aria-hidden="true" />
                Email
              </h3>
              <a
                href={mailLink("Quotation enquiry — Shuddhi Pro Care")}
                className="mt-2 block break-all text-[15px] font-semibold text-[#0c3b3b] underline-offset-4 hover:underline"
              >
                {BUSINESS.email}
              </a>
              <p className="mt-2 text-[13.5px] text-[#5b6b68]">Opens your email app. We reply to enquiries as soon as we can.</p>
            </div>

            <div className="rounded-xl border border-[#e3ddd0] bg-[#faf9f6] p-5">
              <h3 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-[#0c3b3b]">
                <MapPin className="h-4.5 w-4.5 text-[#0f766e]" aria-hidden="true" />
                Address
              </h3>
              <address className="mt-2 text-[15px] not-italic leading-relaxed text-[#12211f]">{BUSINESS.address}</address>
              <a
                href={mapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0f766e] underline underline-offset-4"
              >
                View on Google Maps
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-[#0c3b3b] p-5 text-white">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-300" aria-hidden="true" />
              <div>
                <p className="font-serif text-[18px] font-semibold">Open 24 hours</p>
                <p className="mt-1 text-[14px] leading-relaxed text-white/80">{BUSINESS.hoursDetail}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div id="enquiry" className="reveal scroll-mt-32 rounded-2xl border border-[#e3ddd0] bg-[#faf9f6] p-6 sm:p-8">
            <h3 className="font-serif text-[22px] font-semibold text-[#0c3b3b]">Quotation enquiry form</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#41534f]">
              Only the details needed to quote are asked. Nothing is stored on this website — your
              enquiry opens in WhatsApp so you can review and send it yourself.
            </p>

            {submitted ? (
              <div role="status" className="mt-6 rounded-xl border border-[#bfe3dc] bg-[#e6f2f0] p-5">
                <p className="flex items-center gap-2 font-semibold text-[#0c3b3b]">
                  <CheckCircle2 className="h-5 w-5 text-[#0f766e]" aria-hidden="true" />
                  WhatsApp opened with your enquiry.
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-[#41534f]">
                  If WhatsApp did not open, please call us on{" "}
                  <a href={telLink(BUSINESS.phones[0])} className="font-semibold text-[#0c3b3b] underline underline-offset-4">
                    {BUSINESS.phoneDisplay[0]}
                  </a>{" "}
                  or email{" "}
                  <a href={mailLink()} className="font-semibold text-[#0c3b3b] underline underline-offset-4">
                    {BUSINESS.email}
                  </a>
                  . Your details were not saved anywhere — this site has no backend database.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setState(INITIAL);
                    setErrors({});
                    setTouched(false);
                    setSubmitted(false);
                  }}
                  className="mt-4 rounded-lg border border-[#0c3b3b] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#0c3b3b] hover:bg-[#f1ede4]"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {/* Honeypot — hidden from humans */}
                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="website">Website (leave empty)</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    autoComplete="off"
                    tabIndex={-1}
                    value={state.website}
                    onChange={(e) => update("website", e.target.value)}
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-[13.5px] font-semibold text-[#0c3b3b]">
                      Your name <span aria-hidden="true" className="text-red-600">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Ramesh Kumar"
                      value={state.name}
                      onChange={(e) => update("name", e.target.value)}
                      onBlur={() => setTouched(true)}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={inputCls(errors.name)}
                    />
                    {errors.name && (
                      <p id="name-error" role="alert" className="mt-1.5 text-[13px] text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-[13.5px] font-semibold text-[#0c3b3b]">
                      Phone number <span aria-hidden="true" className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      value={state.phone}
                      onChange={(e) => update("phone", e.target.value)}
                      onBlur={() => setTouched(true)}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      className={inputCls(errors.phone)}
                    />
                    {errors.phone && (
                      <p id="phone-error" role="alert" className="mt-1.5 text-[13px] text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-[13.5px] font-semibold text-[#0c3b3b]">
                      Service required <span aria-hidden="true" className="text-red-600">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={state.service}
                      onChange={(e) => update("service", e.target.value)}
                      onBlur={() => setTouched(true)}
                      aria-invalid={!!errors.service}
                      aria-describedby={errors.service ? "service-error" : undefined}
                      className={inputCls(errors.service)}
                    >
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                      <option value="Multiple services / not sure">Multiple services / not sure</option>
                    </select>
                    {errors.service && (
                      <p id="service-error" role="alert" className="mt-1.5 text-[13px] text-red-700">
                        {errors.service}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="location" className="mb-1.5 block text-[13.5px] font-semibold text-[#0c3b3b]">
                      Location / area
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="e.g. Yelahanka New Town"
                      value={state.location}
                      onChange={(e) => update("location", e.target.value)}
                      className={inputCls()}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-[13.5px] font-semibold text-[#0c3b3b]">
                    Details about the work
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={500}
                    placeholder="e.g. 2BHK flat, sofa with 5 seats, carpet approx. 10x12 ft…"
                    value={state.message}
                    onChange={(e) => update("message", e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : "message-hint"}
                    className={inputCls(errors.message)}
                  />
                  <p id="message-hint" className="mt-1.5 text-[12.5px] text-[#5b6b68]">
                    {state.message.length}/500 characters. Please do not share sensitive personal information.
                  </p>
                  {errors.message && (
                    <p id="message-error" role="alert" className="mt-1.5 text-[13px] text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0f766e] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0c3b3b]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send enquiry via WhatsApp
                </button>
                <p className="text-center text-[12.5px] leading-relaxed text-[#5b6b68]">
                  Submitting opens WhatsApp with your message pre-filled. No information is stored on
                  this website. By sending, you agree to be contacted about your enquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
