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

import { INITIAL, validate, enquiryUrl, type FormState, type Errors } from "@/lib/enquiry";
import { Button } from "@/components/ui/button";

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

    setSubmitted(true);
    window.open(enquiryUrl(state), "_blank", "noopener,noreferrer");
  }

  const inputCls = (hasError?: string) =>
    `w-full rounded-lg border bg-card px-3.5 py-3 text-[15px] text-charcoal placeholder:text-muted-foreground ${
      hasError ? "border-destructive" : "border-input hover:border-sage focus:border-primary"
    }`;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-border bg-card">
      <div className="container-site py-20 lg:py-28">
        <div className="reveal max-w-2xl">
          <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-primary">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            Contact &amp; enquiry
          </p>
          <h2 id="contact-heading" className="mt-4 font-serif text-[36px] font-medium leading-tight text-primary sm:text-[46px]">
            Request a quotation.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">
            A home, an office, a whole building — tell us what needs care.
            Call or send us a message, any time of day.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Contact details */}
          <div className="reveal space-y-4">
            <div className="border-b border-border pb-6">
              <h3 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-primary">
                <Phone className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
                Phone
              </h3>
              <ul className="mt-3 space-y-2">
                {BUSINESS.phones.map((n, i) => (
                  <li key={n}>
                    <a href={telLink(n)} className="text-[16px] font-semibold text-primary underline-offset-4 hover:underline">
                      {BUSINESS.phoneDisplay[i]}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[13.5px] text-muted-foreground">Tap to call. Available 24 hours.</p>
            </div>

            <div className="border-b border-border pb-6">
              <h3 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-primary">
                <MessageCircle className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
                WhatsApp
              </h3>
              <p className="mt-2 text-[16px] font-semibold text-primary">{BUSINESS.whatsappDisplay}</p>
              <a
                href={whatsappLink("Hello Shuddhi Pro Care, I would like a quotation for cleaning services.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2.5 text-[14px] font-semibold text-primary-foreground hover:bg-primary"
              >
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="border-b border-border pb-6">
              <h3 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-primary">
                <Mail className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
                Email
              </h3>
              <a
                href={mailLink("Quotation enquiry — Shuddhi Pro Care")}
                className="mt-2 block break-all text-[15px] font-semibold text-primary underline-offset-4 hover:underline"
              >
                {BUSINESS.email}
              </a>
              <p className="mt-2 text-[13.5px] text-muted-foreground">Opens your email app. We reply to enquiries as soon as we can.</p>
            </div>

            <div className="border-b border-border pb-6">
              <h3 className="flex items-center gap-2 font-serif text-[18px] font-semibold text-primary">
                <MapPin className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
                Address
              </h3>
              <address className="mt-2 text-[15px] not-italic leading-relaxed text-charcoal">{BUSINESS.address}</address>
              <a
                href={mapsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary underline underline-offset-4"
              >
                View on Google Maps
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="flex items-start gap-3 rounded-lg bg-primary p-5 text-primary-foreground">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
              <div>
                <p className="font-serif text-[18px] font-semibold">Enquiries 24 hours</p>
                <p className="mt-1 text-[14px] leading-relaxed text-primary-foreground/80">{BUSINESS.hoursDetail}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div id="enquiry" className="reveal scroll-mt-32 rounded-lg border border-border bg-background p-6 sm:p-8">
            <h3 className="font-serif text-[22px] font-semibold text-primary">Quotation enquiry form</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
              Share a few details about the work you need. We’ll confirm the scope and quotation with you.
            </p>

            {submitted ? (
              <div role="status" className="mt-6 rounded-lg border border-sage bg-sage-soft p-5">
                <p className="flex items-center gap-2 font-semibold text-primary">
                  <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                  Your enquiry is ready to send.
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                  Review and send your message in WhatsApp. If it did not open, use the link below or call{" "}
                  <a href={telLink(BUSINESS.phones[0])} className="font-semibold text-primary underline underline-offset-4">
                    {BUSINESS.phoneDisplay[0]}
                  </a>{" "}
                  or email{" "}
                  <a href={mailLink()} className="font-semibold text-primary underline underline-offset-4">
                    {BUSINESS.email}
                  </a>
                  . Your details have not been saved on this website.
                </p>
                <Button asChild variant="link" className="mt-3 px-0"><a href={enquiryUrl(state)} target="_blank" rel="noopener noreferrer">Open your enquiry in WhatsApp <ArrowUpRight aria-hidden="true" /></a></Button>
                <Button
                  variant="outline" size="lg"
                  type="button"
                  onClick={() => {
                    setState(INITIAL);
                    setErrors({});
                    setTouched(false);
                    setSubmitted(false);
                  }}
                  className="mt-4"
                >
                  Send another enquiry
                </Button>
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
                    <label htmlFor="name" className="mb-1.5 block text-[13.5px] font-semibold text-primary">
                      Your name <span aria-hidden="true" className="text-destructive">*</span>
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
                      <p id="name-error" role="alert" className="mt-1.5 text-[13px] text-destructive">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-[13.5px] font-semibold text-primary">
                      Phone number <span aria-hidden="true" className="text-destructive">*</span>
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
                      <p id="phone-error" role="alert" className="mt-1.5 text-[13px] text-destructive">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="service" className="mb-1.5 block text-[13.5px] font-semibold text-primary">
                      Service required <span aria-hidden="true" className="text-destructive">*</span>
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
                      <p id="service-error" role="alert" className="mt-1.5 text-[13px] text-destructive">
                        {errors.service}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="location" className="mb-1.5 block text-[13.5px] font-semibold text-primary">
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
                  <label htmlFor="message" className="mb-1.5 block text-[13.5px] font-semibold text-primary">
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
                  <p id="message-hint" className="mt-1.5 text-[12.5px] text-muted-foreground">
                    {state.message.length}/500 characters. Please do not share sensitive personal information.
                  </p>
                  {errors.message && (
                    <p id="message-error" role="alert" className="mt-1.5 text-[13px] text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit" size="siteLg"
                  className="w-full"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send enquiry via WhatsApp
                </Button>
                <p className="text-center text-[12.5px] leading-relaxed text-muted-foreground">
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
