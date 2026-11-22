import { Building2, Clock, Home, MapPin } from "lucide-react";

const ITEMS = [
  { icon: Clock, title: "10 years", text: "of cleaning and maintenance work" },
  { icon: Clock, title: "24 hours", text: "available for calls and WhatsApp" },
  { icon: Home, title: "Residential", text: "homes, flats and apartments" },
  { icon: Building2, title: "Commercial", text: "offices and multi-storey buildings" },
];

export default function TrustBar() {
  return (
    <section aria-label="Highlights" className="border-b border-border bg-card">
      <div className="container-site grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:divide-x lg:divide-border">
        {ITEMS.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className={`flex items-start gap-3 ${i > 0 ? "lg:pl-8" : ""}`}>
            <Icon className="mt-1 h-5 w-5 shrink-0 text-sage" aria-hidden="true" />
            <div>
              <p className="font-serif text-[22px] font-medium text-primary sm:text-[26px]">{title}</p>
              <p className="mt-0.5 text-[13.5px] leading-snug text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="sr-only">
        <MapPin aria-hidden="true" /> Based in Yelahanka, Bengaluru.
      </p>
    </section>
  );
}
