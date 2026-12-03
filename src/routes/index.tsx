import { createFileRoute } from "@tanstack/react-router";
import { SERVICES } from "@/lib/data";
import poster from "@/assets/site/poster.jpg.asset.json";
import SitePage from "@/components/site/SitePage";

const SITE = "https://shuddhiprocare.lovable.app";
const title = "Shuddhi Pro Care | Professional Cleaning Services in Yelahanka, Bengaluru";
const description =
  "Professional cleaning services in Yelahanka, Bengaluru. Deep cleaning, sofa cleaning, carpet cleaning, glass cleaning, facade cleaning and commercial cleaning. Contact Shuddhi Pro Care for a quotation.";
const image = `${SITE}${poster.url}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  additionalType: "https://schema.org/HomeAndConstructionBusiness",
  name: "Shuddhi Pro Care",
  url: `${SITE}/`,
  image,
  description: "Professional residential and commercial cleaning and maintenance services in Yelahanka, Bengaluru, with 10 years of experience.",
  telephone: "+917975812875",
  email: "shuddhiprocare@gmail.com",
  contactPoint: [
    { "@type": "ContactPoint", telephone: "+917975812875", contactType: "customer service", areaServed: "IN" },
    { "@type": "ContactPoint", telephone: "+918971643938", contactType: "customer service", areaServed: "IN" },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "#126 Dine, Muneshwara Layout, Veersagara, Yelahanka",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    postalCode: "560064",
    addressCountry: "IN",
  },
  areaServed: [{ "@type": "Place", name: "Yelahanka, Bengaluru" }, { "@type": "City", name: "Bengaluru" }],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Cleaning Services",
    itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.short } })),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:site_name", content: "Shuddhi Pro Care" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: `${SITE}/` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: SitePage,
});
