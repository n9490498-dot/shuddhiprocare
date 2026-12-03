import { ArrowUpRight } from "lucide-react";
import { SERVICES, whatsappLink } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-background py-20 lg:py-28">
      <div className="container-site">
        <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">
              <span className="h-px w-10 bg-sage" aria-hidden="true" />
              Our services
            </p>
            <h2 id="services-heading" className="mt-4 text-[36px] font-medium leading-tight text-primary sm:text-[48px]">
              Nine services, one careful team.
            </h2>
          </div>
          <p className="max-w-md text-[15.5px] leading-relaxed text-muted-foreground">
            From a single sofa to a multi-storey glass facade. Tell us the space and the work needed —
            we confirm the scope and quote before we begin.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.id} className="reveal">
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow duration-300 hover:shadow-lift">
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={s.image}
                    alt={s.alt}
                    width={1536}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-sm bg-card/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                    {String(i + 1).padStart(2, "0")} · {s.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-[23px] font-medium text-primary">{s.name}</h3>
                  <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted-foreground">{s.detail}</p>
                  <a
                    href={whatsappLink(`Hello Shuddhi Pro Care, I would like a quotation for ${s.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 self-start border-b border-primary pb-0.5 text-[14px] font-semibold text-primary transition-colors hover:border-sage hover:text-sage"
                    aria-label={`Enquire about ${s.name} on WhatsApp`}
                  >
                    Enquire about this service
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
