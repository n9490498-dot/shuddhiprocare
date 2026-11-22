import { Clock3, Handshake, MapPin, ShieldCheck } from "lucide-react";

const REASONS = [
  { icon: ShieldCheck, title: "Experienced team", text: "10 years of cleaning and maintenance work across homes, offices and buildings." },
  { icon: Clock3, title: "Available 24 hours", text: "Call or WhatsApp any time. We respond and schedule work at a time that suits you." },
  { icon: Handshake, title: "Clear quotations", text: "Scope and price are agreed before we start, so there are no surprises on the day." },
  { icon: MapPin, title: "Local to Yelahanka", text: "Based in Veersagara, Yelahanka — easy to reach for site visits and quotations." },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-heading" className="bg-primary py-20 text-primary-foreground lg:py-28">
      <div className="container-site">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">
            <span className="h-px w-10 bg-sage" aria-hidden="true" />
            Why choose us
          </p>
          <h2 id="why-heading" className="mt-4 text-[36px] font-medium leading-tight sm:text-[46px]">
            Care in every detail.
          </h2>
        </div>
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg bg-primary-foreground/15 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="reveal bg-primary p-8">
              <Icon className="h-7 w-7 text-sage" aria-hidden="true" />
              <h3 className="mt-6 text-[22px] font-medium">{title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-primary-foreground/75">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
