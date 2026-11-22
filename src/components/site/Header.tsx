import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import logo from "@/assets/site/logo.webp.asset.json";
import { BUSINESS, NAV_LINKS, telLink } from "@/lib/data";
import { btn } from "./ui";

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
    <header
      className={`sticky top-0 z-50 border-b bg-card/95 backdrop-blur transition-shadow ${
        scrolled ? "border-border shadow-card" : "border-transparent"
      }`}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-4">
        <a href="#home" className="flex shrink-0 items-center" aria-label="Shuddhi Pro Care — home">
          <img src={logo.url} alt="Shuddhi Pro Care logo" width={496} height={236} className="h-12 w-auto sm:h-14" />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-[14px] font-medium text-charcoal transition-colors hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={telLink(BUSINESS.phones[0])} className="flex items-center gap-2 text-[14px] font-semibold text-primary">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {BUSINESS.phoneDisplay[0]}
          </a>
          <a href="#enquiry" className={btn("primary", "sm")}>
            Get a Quotation
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-card text-primary lg:hidden"
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-border bg-background lg:hidden"
        >
          <ul className="container-site divide-y divide-border py-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-serif text-[22px] text-primary"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="container-site grid gap-3 py-6">
            <a href={telLink(BUSINESS.phones[0])} className={btn("outline", "lg")}>
              <Phone className="h-4 w-4" aria-hidden="true" /> Call {BUSINESS.phoneDisplay[0]}
            </a>
            <a href="#enquiry" onClick={() => setOpen(false)} className={btn("primary", "lg")}>
              Get a Quotation
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
