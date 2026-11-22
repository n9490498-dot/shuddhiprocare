import { useEffect, useState } from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import About from "@/components/site/About";
import Services from "@/components/site/Services";
import WhyChooseUs from "@/components/site/WhyChooseUs";
import Gallery from "@/components/site/Gallery";
import EnquiryContact from "@/components/site/EnquiryContact";
import Footer from "@/components/site/Footer";
import LegalModal, { type LegalDoc } from "@/components/site/LegalModal";
import { BUSINESS, telLink, whatsappLink } from "@/lib/data";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function CtaBand() {
  return (
    <section aria-label="Call to action" className="bg-[#0c3b3b]">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <h2 className="font-serif text-[26px] font-semibold leading-tight text-white sm:text-[32px]">
            Ready when you are — day or night.
          </h2>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/75">
            Call or WhatsApp now for a quotation. Tell us the service and your area, and we will
            confirm the scope and price before starting.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={telLink(BUSINESS.phones[0])}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0c3b3b] hover:bg-[#f1ede4]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {BUSINESS.phoneDisplay[0]}
          </a>
          <a
            href={whatsappLink("Hello Shuddhi Pro Care, I would like a quotation for cleaning services.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-white/10"
          >
            WhatsApp
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default function SitePage() {
  const [legal, setLegal] = useState<LegalDoc>(null);
  useReveal();

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-[#0c3b3b] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <CtaBand />
        <EnquiryContact />
      </main>
      <Footer onLegal={setLegal} />
      <LegalModal doc={legal} onClose={() => setLegal(null)} />

      {/* Floating WhatsApp — subtle, bottom-right */}
      <a
        href={whatsappLink("Hello Shuddhi Pro Care, I would like a quotation for cleaning services.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shuddhi Pro Care on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#0f766e] p-3.5 text-white shadow-[0_10px_24px_rgba(12,59,59,0.28)] hover:bg-[#0c3b3b]"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
