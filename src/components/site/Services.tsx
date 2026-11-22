import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SERVICES, whatsappLink } from "@/lib/data";

const IMG_GLASS =
  "https://images.pexels.com/photos/39772103/pexels-photo-39772103.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const IMG_CARPET =
  "https://images.pexels.com/photos/4107284/pexels-photo-4107284.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

function ServiceRow({
  service,
  index,
  open,
  onToggle,
}: {
  service: (typeof SERVICES)[number];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article className="border-b border-[#e3ddd0]">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`service-${service.id}`}
        className="flex w-full items-start gap-4 py-5 text-left sm:gap-6 sm:py-6"
      >
        <span className="pt-1 font-serif text-[15px] font-semibold text-[#0f766e]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-[20px] font-semibold leading-tight text-[#0c3b3b] sm:text-[22px]">
              {service.name}
            </span>
            <span className="rounded-full bg-[#f1ede4] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5b6b68]">
              {service.category}
            </span>
          </span>
          <span className="mt-1 block text-[14.5px] text-[#41534f]">{service.short}</span>
          {open && (
            <span id={`service-${service.id}`} className="mt-3 block max-w-2xl text-[14.5px] leading-relaxed text-[#41534f]">
              {service.detail}
            </span>
          )}
        </span>
        <span className="mt-1 flex shrink-0 items-center gap-2">
          <a
            href={whatsappLink(`Hello Shuddhi Pro Care, I would like a quotation for ${service.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="hidden items-center gap-1 rounded-lg border border-[#0f766e] px-3 py-2 text-[13px] font-semibold text-[#0f766e] hover:bg-[#0f766e] hover:text-white sm:inline-flex"
          >
            Enquire
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <ChevronDown
            className={`h-5 w-5 text-[#5b6b68] transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>
      {/* Mobile enquire link */}
      {open && (
        <div className="pb-5 pl-10 sm:hidden">
          <a
            href={whatsappLink(`Hello Shuddhi Pro Care, I would like a quotation for ${service.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#0f766e] underline underline-offset-4"
          >
            Enquire on WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </article>
  );
}

export default function Services() {
  const [openId, setOpenId] = useState<string | null>("deep-cleaning");
  const interior = SERVICES.filter((s) => s.category === "Interior");
  const exterior = SERVICES.filter((s) => s.category === "Exterior & Glass");

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-[#faf9f6]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Sticky intro */}
          <div className="reveal lg:sticky lg:top-36 lg:self-start">
            <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0f766e]">
              <span className="h-px w-8 bg-[#0f766e]" aria-hidden="true" />
              Our services
            </p>
            <h2 id="services-heading" className="mt-4 font-serif text-[32px] font-semibold leading-tight tracking-tight text-[#0c3b3b] sm:text-[40px]">
              Nine services. One call for a quotation.
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-[#41534f]">
              From a single sofa to an entire building facade, each job is scoped before we start.
              Tap any service to see what it covers, or send us a WhatsApp message with the details
              of your space for an accurate quote.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">
              <figure className="overflow-hidden rounded-xl border border-[#e3ddd0]">
                <img
                  src={IMG_GLASS}
                  alt="Window cleaner with a squeegee working on building glass"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="bg-white px-3 py-2 text-[12px] font-medium text-[#5b6b68]">
                  Glass &amp; facade work
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-xl border border-[#e3ddd0]">
                <img
                  src={IMG_CARPET}
                  alt="Vacuum cleaner on a patterned carpet during carpet cleaning"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="bg-white px-3 py-2 text-[12px] font-medium text-[#5b6b68]">
                  Carpet &amp; floor care
                </figcaption>
              </figure>
            </div>

            <p className="mt-5 rounded-lg border border-[#e3ddd0] bg-white px-4 py-3 text-[13.5px] leading-relaxed text-[#41534f]">
              <strong className="text-[#0c3b3b]">Not sure which service you need?</strong> Describe
              the space on WhatsApp or call us — we will help you choose the right one.
            </p>
          </div>

          {/* Service list */}
          <div className="reveal">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#5b6b68]">
              Interior cleaning
            </h3>
            <div className="mt-2 border-t border-[#e3ddd0]">
              {interior.map((s) => (
                <ServiceRow
                  key={s.id}
                  service={s}
                  index={SERVICES.indexOf(s)}
                  open={openId === s.id}
                  onToggle={() => setOpenId(openId === s.id ? null : s.id)}
                />
              ))}
            </div>

            <h3 className="mt-10 text-[12px] font-bold uppercase tracking-[0.16em] text-[#5b6b68]">
              Exterior &amp; glass
            </h3>
            <div className="mt-2 border-t border-[#e3ddd0]">
              {exterior.map((s) => (
                <ServiceRow
                  key={s.id}
                  service={s}
                  index={SERVICES.indexOf(s)}
                  open={openId === s.id}
                  onToggle={() => setOpenId(openId === s.id ? null : s.id)}
                />
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 rounded-xl bg-[#0c3b3b] px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between">
              <p className="font-serif text-[20px] font-semibold leading-snug">
                Need more than one service?
              </p>
              <a
                href="#enquiry"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-[14px] font-semibold text-[#0c3b3b] hover:bg-[#f1ede4]"
              >
                Request a combined quote
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
