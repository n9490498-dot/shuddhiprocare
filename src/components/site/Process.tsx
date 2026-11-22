const STEPS = [
  { title: "Tell us the job", text: "Call, WhatsApp or use the form. Share the service, the area and any details." },
  { title: "Scope & quotation", text: "We confirm what is included and give you a price before any work is booked." },
  { title: "Scheduled visit", text: "Our team arrives at the agreed time with the equipment the job needs." },
  { title: "Final check", text: "We walk through the finished work with you before we leave." },
];

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="bg-secondary py-20 lg:py-28">
      <div className="container-site">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">
            <span className="h-px w-10 bg-sage" aria-hidden="true" />
            How we work
          </p>
          <h2 id="process-heading" className="mt-4 text-[36px] font-medium leading-tight text-primary sm:text-[46px]">
            A simple, clear process.
          </h2>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal border-t-2 border-primary pt-6">
              <span className="font-serif text-[44px] font-normal italic leading-none text-sage">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[21px] font-medium text-primary">{s.title}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
