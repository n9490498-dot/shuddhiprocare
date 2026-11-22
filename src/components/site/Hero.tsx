import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { BUSINESS, telLink, whatsappLink } from "@/lib/data";

const HERO_IMG =
  "https://images.pexels.com/photos/31983866/pexels-photo-31983866.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="border-b border-[#e3ddd0] bg-[#faf9f6]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:px-8 lg:pb-20 lg:pt-16">
        {/* Copy */}
        <div className="reveal">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#cfe3df] bg-white px-3 py-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#0f766e]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0f766e]" aria-hidden="true" />
            10 years of cleaning experience
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-serif text-[38px] font-semibold leading-[1.08] tracking-tight text-[#0c3b3b] sm:text-[52px] lg:text-[58px]"
          >
            Professional cleaning for homes &amp; buildings in Yelahanka.
          </h1>

          <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-[#41534f] sm:text-[17px]">
            Shuddhi Pro Care provides deep cleaning, glass and facade cleaning, floor, carpet, sofa and
            office wheelchair cleaning across Yelahanka, Bengaluru. Tell us what you need cleaned —
            we will confirm scope and quote before work begins.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappLink("Hello Shuddhi Pro Care, I would like a quotation for cleaning services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0f766e] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0c3b3b]"
            >
              WhatsApp for a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={telLink(BUSINESS.phones[0])}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0c3b3b] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0c3b3b] hover:bg-[#f1ede4]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay[0]}
            </a>
          </div>

          <dl className="mt-9 grid max-w-xl grid-cols-3 divide-x divide-[#e3ddd0] border-y border-[#e3ddd0] py-4">
            <div className="pr-4">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5b6b68]">Experience</dt>
              <dd className="mt-1 font-serif text-[20px] font-semibold text-[#0c3b3b]">10 years</dd>
            </div>
            <div className="px-4">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5b6b68]">Availability</dt>
              <dd className="mt-1 font-serif text-[20px] font-semibold text-[#0c3b3b]">24 hours</dd>
            </div>
            <div className="pl-4">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5b6b68]">Services</dt>
              <dd className="mt-1 font-serif text-[20px] font-semibold text-[#0c3b3b]">9 listed</dd>
            </div>
          </dl>

          <p className="mt-4 flex items-center gap-2 text-[13.5px] text-[#5b6b68]">
            <MapPin className="h-4 w-4 shrink-0 text-[#0f766e]" aria-hidden="true" />
            Based in Yelahanka, Bengaluru — serving homes, offices and buildings nearby.
          </p>
        </div>

        {/* Image */}
        <figure className="reveal relative">
          <div className="overflow-hidden rounded-2xl border border-[#e3ddd0] bg-white p-2 shadow-[0_18px_40px_rgba(12,59,59,0.10)]">
            <img
              src={HERO_IMG}
              alt="Workers cleaning the glass facade of a modern building from a lift platform"
              className="aspect-[4/3] w-full rounded-xl object-cover"
              loading="eager"
              fetchPriority="high"
            />
            <figcaption className="flex items-center justify-between gap-3 px-2 py-3 text-[13px] text-[#5b6b68]">
              <span>Building glass &amp; facade cleaning</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0c3b3b]">
                <Clock className="h-3.5 w-3.5 text-[#0f766e]" aria-hidden="true" />
                Open 24 hours
              </span>
            </figcaption>
          </div>
          <div className="absolute -bottom-4 left-4 rounded-xl border border-[#e3ddd0] bg-white px-4 py-3 shadow-[0_10px_24px_rgba(12,59,59,0.10)] sm:left-6">
            <p className="font-serif text-[18px] font-semibold leading-none text-[#0c3b3b]">10 years</p>
            <p className="mt-1 text-[12px] text-[#5b6b68]">Serving Yelahanka, Bengaluru</p>
          </div>
        </figure>
      </div>
    </section>
  );
}
