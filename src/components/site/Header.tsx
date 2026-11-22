import { useEffect, useState } from "react";
import { Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS, telLink } from "@/lib/data";

function LogoMark() {
  return (
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0c3b3b] text-white"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3.5c2.8 3.4 5 6.2 5 9a5 5 0 0 1-10 0c0-2.8 2.2-5.6 5-9Z" />
        <path d="M9.5 13.5a2.6 2.6 0 0 0 2 2.7" />
      </svg>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="bg-[#082a2a] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-[12.5px] sm:px-6 lg:px-8">
          <p className="flex min-w-0 items-center gap-1.5 text-white/85">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Yelahanka, Bengaluru — 560064</span>
          </p>
          <div className="flex items-center gap-4">
            <p className="hidden items-center gap-1.5 text-white/85 sm:flex">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Open 24 hours
            </p>
            <a
              href={telLink(BUSINESS.phones[0])}
              className="flex items-center gap-1.5 font-semibold text-white hover:text-teal-200"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {BUSINESS.phoneDisplay[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div
        className={`border-b bg-[#faf9f6]/95 backdrop-blur transition-shadow ${
          scrolled ? "border-[#e3ddd0] shadow-[0_1px_12px_rgba(12,59,59,0.06)]" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Shuddhi Pro Care — home">
            <LogoMark />
            <span className="leading-tight">
              <span className="block font-serif text-[19px] font-semibold tracking-tight text-[#0c3b3b] sm:text-[21px]">
                Shuddhi Pro Care
              </span>
              <span className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#5b6b68]">
                Cleaning Services · Yelahanka
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-2 text-[14px] font-medium text-[#12211f] hover:bg-[#f1ede4] hover:text-[#0c3b3b]"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="#enquiry"
              className="rounded-lg bg-[#0f766e] px-4 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0c3b3b]"
            >
              Get a Quotation
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e3ddd0] bg-white text-[#0c3b3b] lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile nav */}
        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="border-t border-[#e3ddd0] bg-[#faf9f6] lg:hidden">
            <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
              <ul className="divide-y divide-[#eee8db]">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 text-[15px] font-medium text-[#12211f]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-2 py-4">
                <a
                  href={telLink(BUSINESS.phones[0])}
                  className="rounded-lg border border-[#0c3b3b] px-4 py-3 text-center text-[14px] font-semibold text-[#0c3b3b]"
                >
                  Call Now
                </a>
                <a
                  href="#enquiry"
                  onClick={() => setOpen(false)}
                  className="rounded-lg bg-[#0f766e] px-4 py-3 text-center text-[14px] font-semibold text-white"
                >
                  Get a Quotation
                </a>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
