import { Check } from "lucide-react";
import { BUSINESS, telLink } from "@/lib/data";

const IMG =
  "https://images.pexels.com/photos/6195275/pexels-photo-6195275.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

const POINTS = [
  "10 years of cleaning and maintenance work in Bengaluru",
  "Based in Yelahanka — easy to reach for site visits and quotations",
  "Interior and exterior services, from sofas to building facades",
  "Available 24 hours for enquiries by phone and WhatsApp",
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <figure className="reveal order-2 lg:order-1">
          <div className="overflow-hidden rounded-2xl border border-[#e3ddd0]">
            <img
              src={IMG}
              alt="Professional cleaner vacuuming a living room floor during a deep cleaning service"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
          <figcaption className="mt-3 text-[13px] text-[#5b6b68]">
            Deep cleaning for homes and commercial spaces in Yelahanka, Bengaluru.
          </figcaption>
        </figure>

        <div className="reveal order-1 lg:order-2">
          <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0f766e]">
            <span className="h-px w-8 bg-[#0f766e]" aria-hidden="true" />
            About us
          </p>
          <h2 id="about-heading" className="mt-4 font-serif text-[32px] font-semibold leading-tight tracking-tight text-[#0c3b3b] sm:text-[40px]">
            A local cleaning team with 10 years behind it.
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-[#41534f]">
            Shuddhi Pro Care is a cleaning and professional maintenance services company based in
            Yelahanka, Bengaluru. For 10 years we have carried out cleaning work for homes, offices
            and buildings — from deep cleaning and floor care to glass, facade and upholstery cleaning.
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-[#41534f]">
            We keep things straightforward: you describe the space and the work needed, we confirm
            what is included, and we quote before starting. No hidden charges, no unnecessary extras.
          </p>

          <ul className="mt-7 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] text-[#12211f]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6f2f0] text-[#0f766e]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#services"
              className="rounded-lg bg-[#0c3b3b] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#082a2a]"
            >
              View our services
            </a>
            <a
              href={telLink(BUSINESS.phones[0])}
              className="rounded-lg border border-[#e3ddd0] bg-white px-5 py-3 text-[14px] font-semibold text-[#0c3b3b] hover:bg-[#f1ede4]"
            >
              Call {BUSINESS.phoneDisplay[0]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
