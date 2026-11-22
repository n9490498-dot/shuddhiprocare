import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS, telLink, whatsappLink } from "@/lib/data";
import { QUOTE_MSG } from "./ui";

export default function MobileActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={telLink(BUSINESS.phones[0])} className="flex items-center justify-center gap-2 py-4 text-[15px] font-semibold text-primary">
        <Phone className="h-4 w-4" aria-hidden="true" /> Call Now
      </a>
      <a
        href={whatsappLink(QUOTE_MSG)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-primary py-4 text-[15px] font-semibold text-primary-foreground"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
      </a>
    </div>
  );
}
