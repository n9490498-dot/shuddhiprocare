import { buttonVariants } from "@/components/ui/button";

const variants = { primary: "default", light: "siteLight", ghostLight: "siteGhostLight", outline: "siteOutline", sage: "siteSage" } as const;
const sizes = { md: "siteMd", lg: "siteLg", sm: "siteSm" } as const;
export function btn(variant: keyof typeof variants = "primary", size: keyof typeof sizes = "md") {
  return buttonVariants({ variant: variants[variant], size: sizes[size] });
}
export const QUOTE_MSG = "Hello Shuddhi Pro Care, I would like a quotation for cleaning services.";
