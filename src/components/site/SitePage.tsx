import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import Header from "./Header";
import Hero from "./Hero";
import TrustBar from "./TrustBar";
import Services from "./Services";
import About from "./About";
import WhyChooseUs from "./WhyChooseUs";
import Process from "./Process";
import EnquiryContact from "./EnquiryContact";
import Footer from "./Footer";
import MobileActions from "./MobileActions";
import LegalModal, { type LegalDoc } from "./LegalModal";
import { whatsappLink } from "@/lib/data";
import { QUOTE_MSG } from "./ui";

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
      { threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function SitePage() {
  const [legal, setLegal] = useState<LegalDoc>(null);
  useReveal();

  return (
    <div className="min-h-screen bg-background pb-14 md:pb-0">
      <a
        href="#services"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <About />
        <WhyChooseUs />
        <Process />
        <EnquiryContact />
      </main>
      <Footer onLegal={setLegal} />
      <LegalModal doc={legal} onClose={() => setLegal(null)} />
      <MobileActions />
      <a
        href={whatsappLink(QUOTE_MSG)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shuddhi Pro Care on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lift transition-colors hover:bg-primary-deep md:flex"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
