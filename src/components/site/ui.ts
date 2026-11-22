// Shared button variants for the site, built only from design tokens.
const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors duration-200 disabled:opacity-60";
const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-deep",
  light: "bg-ivory text-primary hover:bg-secondary",
  ghostLight: "border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10",
  outline: "border border-primary text-primary hover:bg-secondary",
  sage: "bg-sage text-primary-deep hover:bg-sage-soft",
} as const;
const sizes = { md: "px-5 py-3 text-[14.5px]", lg: "px-7 py-4 text-[15.5px]", sm: "px-4 py-2.5 text-[14px]" } as const;
export function btn(variant: keyof typeof variants = "primary", size: keyof typeof sizes = "md") {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}
export const QUOTE_MSG = "Hello Shuddhi Pro Care, I would like a quotation for cleaning services.";
