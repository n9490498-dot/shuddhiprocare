import { useEffect, type ReactNode } from "react";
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
        <p>
          This website is designed to work without tracking. We do not use advertising cookies,
          analytics cookies or cross-site tracking on this site.
        </p>
        <h4>What this means</h4>
        <ul>
          <li>No cookies are set for tracking your visits.</li>
          <li>No visitor profiling or ad targeting is performed.</li>
          <li>Your enquiry form details are not stored in browser storage.</li>
        </ul>
        <p>
          If we add analytics or other tracking in the future, this policy will be updated and
          consent will be requested where required.
        </p>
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
      className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-scroll flex max-h-[92vh] w-full max-w-2xl flex-col overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-[#e3ddd0] bg-white px-6 py-4">
          <h2 className="font-serif text-[22px] font-semibold text-[#0c3b3b]">{content.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e3ddd0] text-[#0c3b3b] hover:bg-[#f1ede4]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="legal-body px-6 py-5 text-[14.5px] leading-relaxed text-[#41534f]">
          {content.body}
        </div>
      </div>
      <style>{`
        .legal-body h4 { font-family: var(--font-serif); font-weight: 600; color: #0c3b3b; margin: 1.25rem 0 0.4rem; font-size: 16px; }
        .legal-body p { margin-top: 0.5rem; }
        .legal-body ul { list-style: disc; padding-left: 1.25rem; margin-top: 0.5rem; }
        .legal-body li { margin-top: 0.25rem; }
        .legal-body .notice { margin-top: 1.25rem; border: 1px solid #e3ddd0; background: #faf9f6; border-radius: 8px; padding: 0.75rem 1rem; font-size: 13px; }
      `}</style>
    </div>
  );
}
