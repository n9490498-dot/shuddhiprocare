import { createFileRoute } from "@tanstack/react-router";
import { SERVICES } from "@/lib/data";
import SitePage from "@/components/site/SitePage";

const title = "Shuddhi Pro Care | Cleaning Services in Yelahanka, Bengaluru";
const description =
  "Cleaning and maintenance in Yelahanka, Bengaluru: deep cleaning, glass and facade, floor, carpet, sofa and office chair cleaning. 10 years of experience. Open 24 hours.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,

});

function Home() {
  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Shuddhi Pro Care",
    description: "Residential and commercial cleaning and professional maintenance services in Yelahanka, Bengaluru.",
    telephone: ["+917975812875", "+918971643938"],
    email: "shuddhiprocare@gmail.com",
    address: { "@type": "PostalAddress", streetAddress: "#126 Dine, Muneshwara Layout, Veersagara", addressLocality: "Yelahanka, Bengaluru", addressRegion: "Karnataka", postalCode: "560064", addressCountry: "IN" },
    areaServed: "Yelahanka, Bengaluru",
    openingHours: "Mo-Su 00:00-23:59",
    hasOfferCatalog: { "@type": "OfferCatalog", name: "Cleaning Services", itemListElement: SERVICES.map(s => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.short } })) },
  };
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} /><SitePage /></>;
}
