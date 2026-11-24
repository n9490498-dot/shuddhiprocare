import { useEffect, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { BUSINESS } from "@/lib/data";

export type LegalDoc = "privacy" | "terms" | "cookies" | null;

const UPDATED = "24 November 2026";

const DOCS: Record<Exclude<LegalDoc, null>, { title: string; body: ReactNode }> = {
  privacy: {
    title: "Privacy Policy",
    body: (
      <>
        <p>Last updated: {UPDATED}</p>
        <p>
          This policy explains how <strong>Shuddhi Pro Care</strong> ("we") handles information when you
          visit this website or contact us about cleaning services.
        </p>
        <h4>Information you give us</h4>
        <p>
          The enquiry form asks for your name, phone number, the service you need, and optionally your
          area and details about the work. The website does not save these details. Pressing the button
          prepares a WhatsApp message that you check and send yourself. When you call, WhatsApp or
          email us, we receive the details you choose to share.
        </p>
        <h4>How we use it</h4>
        <ul>
          <li>To reply to your enquiry and give a quotation.</li>
          <li>To schedule and carry out the work you book.</li>
          <li>To contact you about that enquiry or booking.</li>
        </ul>
        <p>We do not sell your information or use it for advertising.</p>
        <h4>Visitor statistics</h4>
        <p>
          We use Lovable's built-in visitor analytics to understand how the site is used. It records the
          pages visited, where visitors came from, their country, browser, operating system and device
          type, how long they stay, how fast pages load, errors, and which buttons and links are clicked.
          It uses no cookies, stores nothing on your device, does not keep IP addresses and does not
          identify you. Detailed data is kept for 90 days and daily summaries for a year. Lovable
          collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a> explains how it handles it.
        </p>
        <h4>Other services</h4>
        <ul>
          <li>Fonts are loaded from Google Fonts, which receives your IP address and browser details when the page loads.</li>
          <li>Our hosting provider receives standard technical information needed to deliver the site, images and video.</li>
          <li>WhatsApp, Google Maps, your phone and your email app are used only when you choose those links, under their own privacy policies.</li>
        </ul>
        <h4>How long we keep enquiries</h4>
        <p>
          Messages you send us by WhatsApp, phone or email are kept only as long as needed to handle your
          enquiry, provide the service and keep reasonable business records.
        </p>
        <h4>Your rights</h4>
        <p>
          You can ask to see, correct or delete the personal information we hold about you, or withdraw
          consent to further contact, by writing to {BUSINESS.email} or calling {BUSINESS.phoneDisplay[0]}.
          We will respond within a reasonable time.
        </p>
        <h4>Contact</h4>
        <p>
          Shuddhi Pro Care, {BUSINESS.address}. Email: {BUSINESS.email}. Phone: {BUSINESS.phoneDisplay.join(" / ")}.
        </p>
      </>
    ),
  },
  terms: {
    title: "Terms & Conditions",
    body: (
      <>
        <p>Last updated: {UPDATED}</p>
        <p>
          These terms apply when you use this website or book services from <strong>Shuddhi Pro Care</strong>.
        </p>
        <h4>Quotations</h4>
        <p>
          Prices depend on the size, condition and access of the area. We confirm the scope and price with
          you before work begins. Any extra work found on site is agreed with you before we do it.
        </p>
        <h4>Bookings and access</h4>
        <p>
          Visits are scheduled by agreement. Please give us safe access and tell us in advance about
          fragile or valuable items, pets, surface materials or building rules such as permits for exterior
          work.
        </p>
        <h4>Changes and cancellations</h4>
        <p>
          If you need to change or cancel a booking, please tell us as early as possible by phone or
          WhatsApp. Any charges for late cancellation are agreed with you when you book.
        </p>
        <h4>Payment</h4>
        <p>Payment terms, including any advance, are agreed with your quotation.</p>
        <h4>Concerns about the work</h4>
        <p>
          If you are not satisfied with any part of the work, please tell us at the end of the visit or as
          soon as possible afterwards so we can review it with you.
        </p>
        <h4>Responsibility</h4>
        <p>
          We take care with your property. Please report any damage promptly so we can look into it.
          Nothing in these terms limits rights you have under Indian consumer law.
        </p>
        <h4>Website</h4>
        <p>
          Information on this website is general. Photographs illustrate the type of service and are not
          records of specific past jobs. We may update services and these terms from time to time.
        </p>
        <h4>Contact</h4>
        <p>{BUSINESS.email} · {BUSINESS.phoneDisplay.join(" / ")}</p>
      </>
    ),
  },
  cookies: {
    title: "Cookie Policy",
    body: (
      <>
        <p>Last updated: {UPDATED}</p>
        <p>This website does not set cookies for tracking or advertising.</p>
        <h4>Visitor statistics</h4>
        <p>
          Our visitor statistics are provided by Lovable and use no cookies. Nothing is stored on your
          device and visitors are not identified. Page visits, time on page, page speed, errors and clicks
          are recorded for every visitor. See the Privacy Policy for details.
        </p>
        <h4>Enquiry form</h4>
        <p>Your enquiry form details are not saved in your browser or on this website.</p>
        <h4>Other services</h4>
        <p>
          Google Fonts loads the typefaces. WhatsApp and Google Maps may set their own cookies only after
          you open their links, under their own policies.
        </p>
        <h4>Changes</h4>
        <p>If we add advertising or other tracking, we will update this policy and ask for consent where required.</p>
      </>
    ),
  },
};

export default function LegalModal({
  doc,
  onClose,
}: {
  doc: LegalDoc;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!doc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [doc, onClose]);

  if (!doc) return null;
  const content = DOCS[doc];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
      className="fixed inset-0 z-[100] flex items-end justify-center bg-primary-deep/60 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-scroll flex max-h-[92vh] w-full max-w-2xl flex-col overflow-y-auto rounded-t-lg bg-card shadow-2xl sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card px-6 py-4">
          <h2 className="font-serif text-[22px] font-semibold text-primary">{content.title}</h2>
          <Button variant="outline" size="icon"
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-primary hover:bg-secondary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>
        <div className="legal-body px-6 py-5 text-[14.5px] leading-relaxed text-muted-foreground">
          {content.body}
          <p className="notice">These pages are a plain-language draft, not legal advice. Please review them, ideally with a qualified adviser, before relying on them.</p>
        </div>
      </div>

    </div>
  );
}
