import { useEffect, useRef } from "react";
import { MessageCircle, Phone } from "lucide-react";
import heroVideo from "@/assets/site/hero.mp4.asset.json";
import heroVideoMobile from "@/assets/site/hero-m.mp4.asset.json";
import poster from "@/assets/site/poster.jpg.asset.json";
import { BUSINESS, telLink, whatsappLink } from "@/lib/data";
import { QUOTE_MSG, btn } from "./ui";

export const HERO_PLAYBACK_RATE = 0.7;

export default function Hero() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      v.pause();
      return;
    }
    const setRate = () => {
      v.defaultPlaybackRate = HERO_PLAYBACK_RATE;
      v.playbackRate = HERO_PLAYBACK_RATE;
    };
    setRate();
    v.addEventListener("loadedmetadata", setRate);
    v.addEventListener("play", setRate);
    v.play().catch(() => {});
    return () => {
      v.removeEventListener("loadedmetadata", setRate);
      v.removeEventListener("play", setRate);
    };
  }, []);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[min(850px,calc(100svh-150px))] items-end overflow-hidden bg-primary-deep md:items-center"
    >
      <video
        ref={ref}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        poster={poster.url}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src={heroVideoMobile.url} type="video/mp4" media="(max-width: 767px)" />
        <source src={heroVideo.url} type="video/mp4" />
      </video>
      <div className="bg-hero-overlay absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-site py-16 md:py-24">
        <div className="max-w-2xl text-primary-foreground">
          <p className="eyebrow text-sage-soft">
            <span className="h-px w-10 bg-sage" aria-hidden="true" />
            Yelahanka, Bengaluru · 10 years of care
          </p>
          <h1
            id="hero-heading"
            className="mt-6 text-[44px] font-medium leading-[1.04] sm:text-[60px] lg:text-[76px]"
          >
            Professional Cleaning.
            <span className="block italic text-sage-soft">Exceptional Care.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-primary-foreground/85 sm:text-[18px]">
            Reliable residential and commercial cleaning solutions delivered with care, precision and
            experience.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={telLink(BUSINESS.phones[0])} className={btn("light", "lg")}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
            <a href={whatsappLink(QUOTE_MSG)} target="_blank" rel="noopener noreferrer" className={btn("ghostLight", "lg")}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
