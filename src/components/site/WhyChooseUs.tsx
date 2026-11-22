import { Clock3, Handshake, MapPin, ShieldCheck } from "lucide-react";

const REASONS = [
  {
    icon: ShieldCheck,
    title: "10 years of experience",
    text: "A decade of cleaning and maintenance work in Bengaluru. You deal with a team that knows the work, not a new or occasional provider.",
  },
  {
    icon: Clock3,
    title: "Available 24 hours",
    text: "We take enquiries round the clock by phone and WhatsApp, so you can reach us when it suits you — not only during office hours.",
  },
  {
    icon: MapPin,
    title: "Local to Yelahanka",
    text: "Based in Muneshwara Layout, Veersagara, Yelahanka. Local knowledge helps us plan site visits and quote accurately for nearby areas.",
  },
  {
    icon: Handshake,
    title: "Direct, honest quoting",
    text: "You speak directly with us. We confirm the scope and price before work begins — no middlemen, no surprise additions.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-heading" className="border-y border-[#e3ddd0] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal max-w-2xl">
          <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0f766e]">
            <span className="h-px w-8 bg-[#0f766e]" aria-hidden="true" />
            Why choose us
          </p>
          <h2 id="why-heading" className="mt-4 font-serif text-[32px] font-semibold leading-tight tracking-tight text-[#0c3b3b] sm:text-[40px]">
            Straightforward reasons to call us.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-[#41534f]">
            We would rather tell you exactly what we do — and what we do not — than make claims we
            cannot stand behind. Here is what you can expect from Shuddhi Pro Care.
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-[#e3ddd0] bg-[#e3ddd0] sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r) => (
            <article key={r.title} className="reveal flex flex-col bg-white p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#e6f2f0] text-[#0f766e]">
                <r.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-[19px] font-semibold leading-snug text-[#0c3b3b]">{r.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#41534f]">{r.text}</p>
            </article>
          ))}
        </div>

        {/* How it works */}
        <div className="mt-14">
          <h3 className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#5b6b68]">How it works</h3>
          <ol className="mt-5 grid gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                t: "Contact us",
                d: "Call, WhatsApp or email with the service you need and a few details about your space — size, location and condition.",
              },
              {
                n: "02",
                t: "Confirm scope & quote",
                d: "We confirm what is included and give you a quotation before any work begins. Ask anything you need to know.",
              },
              {
                n: "03",
                t: "We do the work",
                d: "Our team carries out the cleaning or maintenance as agreed. You can reach us on the same numbers throughout.",
              },
            ].map((s) => (
              <li key={s.n} className="reveal border-t-2 border-[#0f766e] pt-5">
                <p className="font-serif text-[28px] font-semibold text-[#0f766e]">{s.n}</p>
                <h4 className="mt-1 font-serif text-[19px] font-semibold text-[#0c3b3b]">{s.t}</h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#41534f]">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
