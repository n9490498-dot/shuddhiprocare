import { Camera, ImagePlus } from "lucide-react";

const SLOTS = [
  { label: "Deep cleaning — client photo to be added", service: "Deep Cleaning" },
  { label: "Building glass cleaning — client photo to be added", service: "Building Glass Cleaning" },
  { label: "Facade cleaning — client photo to be added", service: "Facade Cleaning" },
  { label: "Floor cleaning — client photo to be added", service: "Floor Cleaning" },
  { label: "Carpet cleaning — client photo to be added", service: "Carpet Cleaning" },
  { label: "Sofa cleaning — client photo to be added", service: "Sofa Cleaning" },
];

export default function Gallery() {
  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="bg-[#faf9f6]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.16em] text-[#0f766e]">
              <span className="h-px w-8 bg-[#0f766e]" aria-hidden="true" />
              Our work
            </p>
            <h2 id="gallery-heading" className="mt-4 font-serif text-[32px] font-semibold leading-tight tracking-tight text-[#0c3b3b] sm:text-[40px]">
              Project photos coming soon.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#41534f]">
              This gallery is reserved for photographs of our actual completed work. We will add
              client-approved photos here as they become available — we do not use stock images as
              project evidence.
            </p>
          </div>
          <p className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#e3ddd0] bg-white px-4 py-2.5 text-[13px] font-medium text-[#41534f]">
            <Camera className="h-4 w-4 text-[#0f766e]" aria-hidden="true" />
            6 photo slots ready
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SLOTS.map((slot) => (
            <figure
              key={slot.label}
              className="reveal flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#c9c2b0] bg-white px-6 text-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f1ede4] text-[#5b6b68]">
                <ImagePlus className="h-5 w-5" aria-hidden="true" />
              </span>
              <figcaption>
                <span className="block text-[14px] font-semibold text-[#0c3b3b]">{slot.service}</span>
                <span className="mt-1 block text-[13px] text-[#5b6b68]">Client photo to be added</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="reveal mt-6 rounded-lg border border-[#e3ddd0] bg-white px-4 py-3 text-[13.5px] leading-relaxed text-[#41534f]">
          <strong className="text-[#0c3b3b]">For the business owner:</strong> replace each placeholder
          with a real project photograph (with the client&apos;s permission) and add a short caption
          with the service and area. Until then, this section stays clearly marked as pending so
          visitors are never misled.
        </p>
      </div>
    </section>
  );
}
