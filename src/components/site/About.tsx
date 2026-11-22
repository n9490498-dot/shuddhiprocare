import { Check } from "lucide-react";
import rope from "@/assets/site/about-rope.webp.asset.json";
import lift from "@/assets/site/boom-lift.webp.asset.json";
import { BUSINESS, telLink } from "@/lib/data";
import { btn } from "./ui";

const POINTS = [
  "10 years of cleaning and maintenance work",
  "Interior and exterior work — from sofas to building facades",
  "Scope and price confirmed before any work begins",
  "Available 24 hours by phone and WhatsApp",
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-card py-20 lg:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="reveal relative pb-16 pr-10 sm:pr-20">
          <img
            src={rope.url}
            alt="Rope-access team cleaning the glass exterior of a high-rise building"
            loading="lazy"
            className="aspect-square w-full rounded-lg object-cover shadow-card"
          />
          <img
            src={lift.url}
            alt="Boom lift positioned for cleaning a modern glass building facade"
            loading="lazy"
            className="absolute bottom-0 right-0 aspect-[3/4] w-[42%] rounded-lg border-[6px] border-card object-cover shadow-lift"
          />
        </div>

        <div className="reveal">
          <p className="eyebrow">
            <span className="h-px w-10 bg-sage" aria-hidden="true" />
            About Shuddhi Pro Care
          </p>
          <h2 id="about-heading" className="mt-4 text-[36px] font-medium leading-tight text-primary sm:text-[46px]">
            A decade of careful, dependable work.
          </h2>
          <p className="mt-6 text-[16px] leading-relaxed text-muted-foreground">
            Shuddhi Pro Care is a cleaning and professional maintenance company based in Yelahanka,
            Bengaluru. For 10 years we have cleaned homes, offices and buildings — paying close
            attention to detail, whether the job is a living-room sofa or the glass of a multi-storey
            building.
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-muted-foreground">
            We keep things straightforward: you describe the space and the work needed, we confirm what
            is included, and we quote before starting.
          </p>
          <ul className="mt-8 space-y-3">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] text-charcoal">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-primary">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#services" className={btn("primary")}>View our services</a>
            <a href={telLink(BUSINESS.phones[0])} className={btn("outline")}>Call {BUSINESS.phoneDisplay[0]}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
