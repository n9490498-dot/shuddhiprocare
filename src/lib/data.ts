import deep from "@/assets/site/deep.webp.asset.json";
import glass from "@/assets/site/glass.webp.asset.json";
import buildingGlass from "@/assets/site/building-glass.webp.asset.json";
import facade from "@/assets/site/facade.webp.asset.json";
import silicone from "@/assets/site/silicone.webp.asset.json";
import floor from "@/assets/site/floor.webp.asset.json";
import carpet from "@/assets/site/carpet.webp.asset.json";
import sofa from "@/assets/site/sofa.webp.asset.json";
import chair from "@/assets/site/chair.webp.asset.json";

const IMG = { deep, glass, buildingGlass, facade, silicone, floor, carpet, sofa, chair };

export const BUSINESS = {
  name: "Shuddhi Pro Care",
  tagline: "Cleaning & Professional Maintenance Services",
  experience: "10 years",
  location: "Yelahanka, Bengaluru",
  address: "#126 Dine, Muneshwara Layout, Veersagara, Yelahanka, Bengaluru — 560064",
  addressShort: "#126 Dine, Muneshwara Layout, Veersagara, 560064",
  phones: ["7975812875", "8971643938"],
  phoneDisplay: ["+91 79758 12875", "+91 89716 43938"],
  whatsapp: "7975812875",
  whatsappDisplay: "+91 79758 12875",
  email: "shuddhiprocare@gmail.com",
  hours: "Enquiries 24 hours",
  hoursDetail: "Available round the clock — call or WhatsApp any time for enquiries.",
} as const;

export function telLink(number: string) {
  return `tel:+91${number}`;
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/91${BUSINESS.whatsapp}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function mailLink(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const qs = params.toString();
  return `mailto:${BUSINESS.email}${qs ? `?${qs}` : ""}`;
}

export function mapsLink() {
  const q = encodeURIComponent(
    "#126 Dine, Muneshwara Layout, Veersagara, Yelahanka, Bengaluru 560064"
  );
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

export type Service = {
  id: string;
  name: string;
  category: "Interior" | "Exterior & Glass";
  short: string;
  detail: string;
  image: string;
  alt: string;
};

export const SERVICES: Service[] = [
  {
    id: "deep-cleaning",
    name: "Deep Cleaning",
    category: "Interior",
    short: "Thorough cleaning for homes and commercial spaces.",
    detail:
      "Detailed cleaning of floors, surfaces, fittings and hard-to-reach areas to refresh a space that needs more than a regular clean. Suitable before moving in, after renovation, or for periodic maintenance.",
    image: IMG.deep.url,
    alt: "Team of three cleaners deep cleaning a modern apartment kitchen, windows and living room",
  },
  {
    id: "glass-cleaning",
    name: "Glass Cleaning",
    category: "Exterior & Glass",
    short: "Clear, streak-free glass for windows and partitions.",
    detail:
      "Cleaning of window glass, glass doors and partitions to remove dust, marks and build-up, restoring clarity and light. Work is planned around access and the size of the area.",
    image: IMG.glass.url,
    alt: "Workers cleaning large glass panels at ground level and on ropes",
  },
  {
    id: "building-glass-cleaning",
    name: "Building Glass Cleaning",
    category: "Exterior & Glass",
    short: "Glass cleaning for multi-storey buildings.",
    detail:
      "Cleaning of building glass across floors for residential and commercial buildings. The scope, access method and schedule are discussed with you before work begins.",
    image: IMG.buildingGlass.url,
    alt: "Rope-access team cleaning the glass of a tall multi-storey building",
  },
  {
    id: "facade-cleaning",
    name: "Facade Cleaning",
    category: "Exterior & Glass",
    short: "Exterior facade cleaning for a well-kept building.",
    detail:
      "Cleaning of building facades to remove dust, stains and surface build-up, helping the exterior look neat and maintained. Suitable for offices, apartments and commercial properties.",
    image: IMG.facade.url,
    alt: "Rope-access workers cleaning the exterior facade of a commercial building",
  },
  {
    id: "silicone-work",
    name: "Silicone Work",
    category: "Exterior & Glass",
    short: "Silicone sealing and re-sealing work.",
    detail:
      "Silicone application and re-sealing for joints and edges where required. Share details of the area and condition when you enquire so the work can be assessed properly.",
    image: IMG.silicone.url,
    alt: "Two technicians applying and smoothing silicone sealant along office window frames",
  },
  {
    id: "floor-cleaning",
    name: "Floor Cleaning",
    category: "Interior",
    short: "Floor cleaning for homes, offices and common areas.",
    detail:
      "Cleaning of tiled, marble, granite and other hard floors, including stain and mark removal where possible. Floor type and area size help us quote accurately.",
    image: IMG.floor.url,
    alt: "Cleaning team scrubbing and mopping a polished marble office lobby with a safety sign in place",
  },
  {
    id: "carpet-cleaning",
    name: "Carpet Cleaning",
    category: "Interior",
    short: "Carpet cleaning for homes and offices.",
    detail:
      "Cleaning of carpets and rugs to lift embedded dust and everyday marks. Tell us the approximate size and condition of the carpet when requesting a quotation.",
    image: IMG.carpet.url,
    alt: "Two cleaners shampooing office carpet and moving chairs in an open-plan office",
  },
  {
    id: "sofa-cleaning",
    name: "Sofa Cleaning",
    category: "Interior",
    short: "Sofa cleaning for fabric and upholstered sofas.",
    detail:
      "Cleaning of sofas to freshen upholstery and remove surface dust and marks. Share the sofa type, size and number of seats for an accurate quotation.",
    image: IMG.sofa.url,
    alt: "Two upholstery cleaners treating and extracting a large fabric sofa in a living room",
  },
  {
    id: "office-wheelchair-cleaning",
    name: "Office Wheelchair Cleaning",
    category: "Interior",
    short: "Cleaning of office wheelchairs and seating.",
    detail:
      "Cleaning of office wheelchairs and task seating to keep shared workspaces neat and presentable. Bulk quantities for offices can be discussed on call or WhatsApp.",
    image: IMG.chair.url,
    alt: "Team of three cleaning and sanitising rows of office chairs",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;
