import { SERVICES, whatsappLink } from "./data";

export type FormState = {
  name: string;
  phone: string;
  service: string;
  location: string;
  message: string;
  website: string;
};
export type Errors = Partial<Record<keyof FormState, string>>;
export const INITIAL: FormState = { name: "", phone: "", service: "", location: "", message: "", website: "" };
export function sanitise(value: string) {
  return value.trim().replace(/\s+/g, " ").slice(0, 500);
}
export function validate(state: FormState): Errors {
  const errors: Errors = {};
  if (sanitise(state.name).length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^(\+91)?[6-9]\d{9}$/.test(state.phone.replace(/[\s-]/g, ""))) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }
  if (!SERVICES.some((s) => s.name === state.service) && state.service !== "Multiple services / not sure") {
    errors.service = "Please choose a service.";
  }
  if (state.message.length > 500) errors.message = "Please keep your message under 500 characters.";
  return errors;
}
export function enquiryUrl(state: FormState) {
  const lines = [
    "Hello Shuddhi Pro Care, I would like a quotation.",
    `Name: ${sanitise(state.name)}`,
    `Phone: ${sanitise(state.phone)}`,
    `Service required: ${state.service}`,
    state.location.trim() ? `Location / area: ${sanitise(state.location)}` : null,
    state.message.trim() ? `Details: ${sanitise(state.message)}` : null,
  ].filter(Boolean);
  return whatsappLink(lines.join("\n"));
}
