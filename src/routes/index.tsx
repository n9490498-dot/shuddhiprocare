import { createFileRoute } from "@tanstack/react-router";
import SitePage from "@/components/site/SitePage";

const title = "Shree Shudhi Care | Cleaning Services in Yelahanka, Bengaluru";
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
  component: SitePage,
});
