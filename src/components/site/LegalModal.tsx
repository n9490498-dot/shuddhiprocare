import { useEffect, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { BUSINESS } from "@/lib/data";

export type LegalDoc = "privacy" | "terms" | "cookies" | null;

const DOCS: Record<Exclude<LegalDoc, null>, { title: string; body: ReactNode }> = {
  privacy: {
    title: "Privacy Policy",
    body: (
      <>
        <p>
          This Privacy Policy explains how <strong>Shuddhi Pro Care</strong> handles information when
          you use this website or contact us about cleaning services.
        </p>
        <h4>What we collect</h4>
        <p>
          This website does not collect, store or share personal information through a database. If
          you use the enquiry form, the details you enter are used only to prepare a WhatsApp message
          that you review and send yourself. We do not save form submissions on this website.
        </p>
        <p>
          When you contact us by phone, WhatsApp or email, we receive the contact details and enquiry
          details you choose to share so we can respond and provide a quotation.
        </p>
        <h4>How we use information</h4>
        <ul>
          <li>To respond to enquiries and provide quotations.</li>
          <li>To arrange and carry out the requested service.</li>
          <li>To contact you about your enquiry or booking.</li>
        </ul>
        <h4>Sharing</h4>
        <p>
          We do not sell your personal information. Information is shared only where needed to
          provide the service, or where required by law. WhatsApp, phone and email communications
          are processed by those service providers under their own privacy policies.
        </p>
        <h4>Your choices</h4>
        <p>
          You may ask us what information we hold about you, or ask us to delete it, by contacting
          us at {BUSINESS.email} or {BUSINESS.phoneDisplay[0]}.
        </p>
        <h4>Contact</h4>
        <p>
          Shuddhi Pro Care, {BUSINESS.address}. Email: {BUSINESS.email}. Phone:{" "}
          {BUSINESS.phoneDisplay.join(" / ")}.
        </p>
        <p className="notice">
          Note for the business owner: this is a draft policy for review. Please have it checked
          against applicable Indian privacy and data-protection requirements (including the Digital
          Personal Data Protection Act, 2023) before launch.
        </p>
      </>
    ),
  },
  terms: {
    title: "Terms & Conditions",
    body: (
      <>
        <p>
          By using this website and requesting services from <strong>Shuddhi Pro Care</strong>, you
          agree to the terms below.
        </p>
        <h4>Services &amp; quotations</h4>
        <p>
          Services offered include deep cleaning, glass cleaning, building glass cleaning, facade
          cleaning, silicone work, floor cleaning, carpet cleaning, sofa cleaning and office
          wheelchair cleaning. Prices are confirmed by quotation before work begins and depend on
          the scope, size and condition of the area.
        </p>
        <h4>Bookings &amp; access</h4>
        <p>
          Work is scheduled by mutual agreement. Please ensure safe access to the area to be cleaned
          and let us know about fragile items, pets or access restrictions in advance.
        </p>
        <h4>Website information</h4>
        <p>
          Website content is provided for general information about our services. We aim to keep
          details accurate but may update services, prices and availability without notice.
        </p>
        <h4>Liability</h4>
        <p>
          To the extent permitted by law, Shuddhi Pro Care is not liable for loss arising from use
          of this website. Nothing in these terms limits any rights you have under applicable law.
        </p>
        <h4>Contact</h4>
        <p>
          Questions about these terms: {BUSINESS.email} or {BUSINESS.phoneDisplay[0]}.
        </p>
        <p className="notice">
          Note for the business owner: this is a draft for review. Please have it checked by a
          qualified adviser before launch.
        </p>
      </>
    ),
  },
  cookies: {
    title: "Cookie Policy",
    body: (
      <>
        <p>The enquiry form does not write personal details to browser storage or a website database. It prepares a message that you choose to send through WhatsApp.</p>
        <h4>Third-party services</h4>
        <p>Google Fonts delivers the typefaces, and our hosting and media delivery providers receive standard technical request information. WhatsApp and Google Maps open only when you follow their links and apply their own policies.</p>
        <p>We have not added advertising or analytics scripts in the website code. Hosting-level cookies or analytics have not been independently verified; this draft must be checked against the published site before approval.</p>
        <p className="notice">
          Note for the business owner: confirm with your hosting provider that no additional
          tracking cookies are set, and update this page if that changes.
        </p>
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
          <p className="notice"><strong>Draft — awaiting business owner review and approval.</strong></p>
          {content.body}
        </div>
      </div>

    </div>
  );
}
