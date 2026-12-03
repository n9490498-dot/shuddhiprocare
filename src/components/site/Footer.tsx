import { Button } from "@/components/ui/button";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS, SERVICES, mailLink, telLink, whatsappLink } from "@/lib/data";
import type { LegalDoc } from "./LegalModal";

export default function Footer({ onLegal }: { onLegal: (d: LegalDoc) => void }) {
  return (
    <footer className="bg-primary-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-[22px] font-semibold">Shuddhi Pro Care</p>
            <p className="mt-1 text-[12px] font-medium uppercase tracking-[0.14em] text-primary-foreground/60">
              Cleaning Services · Yelahanka
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-primary-foreground/75">
              Cleaning and professional maintenance services in Yelahanka, Bengaluru. 10 years of
              experience. Available 24 hours.
            </p>
            <a
              href={whatsappLink("Hello Shuddhi Pro Care, I would like a quotation for cleaning services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-[14px] font-semibold text-primary-foreground hover:bg-sage"
            >
              WhatsApp us
            </a>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-primary-foreground/60">Navigate</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[14.5px] text-primary-foreground/85 hover:text-primary-foreground hover:underline underline-offset-4">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#enquiry" className="text-[14.5px] text-primary-foreground/85 hover:text-primary-foreground hover:underline underline-offset-4">
                  Request a Quotation
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-primary-foreground/60">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-[14.5px] text-primary-foreground/85 hover:text-primary-foreground hover:underline underline-offset-4">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-primary-foreground/60">Contact</h3>
            <ul className="mt-4 space-y-3 text-[14.5px] text-primary-foreground/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <span>
                  {BUSINESS.phones.map((n, i) => (
                    <span key={n} className="block">
                      <a href={telLink(n)} className="hover:text-primary-foreground hover:underline underline-offset-4">
                        {BUSINESS.phoneDisplay[i]}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <a href={mailLink()} className="break-all hover:text-primary-foreground hover:underline underline-offset-4">
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                <span>Enquiries 24 hours</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-primary-foreground/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-primary-foreground/60">
            © {new Date().getFullYear()} Shuddhi Pro Care. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Button variant="link" type="button" onClick={() => onLegal("privacy")} className="text-[13px] text-primary-foreground/70 hover:text-primary-foreground hover:underline underline-offset-4">
              Privacy Policy
            </Button>
            <Button variant="link" type="button" onClick={() => onLegal("terms")} className="text-[13px] text-primary-foreground/70 hover:text-primary-foreground hover:underline underline-offset-4">
              Terms &amp; Conditions
            </Button>
            <Button variant="link" type="button" onClick={() => onLegal("cookies")} className="text-[13px] text-primary-foreground/70 hover:text-primary-foreground hover:underline underline-offset-4">
              Cookie Policy
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
