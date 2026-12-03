import { describe, expect, it } from "vitest";
import { BUSINESS, SERVICES, telLink, whatsappLink, mailLink } from "@/lib/data";
import { INITIAL, enquiryUrl, validate } from "@/lib/enquiry";
import { HERO_PLAYBACK_RATE } from "@/components/site/Hero";

describe("Verified business facts", () => {
  it("keeps both phone destinations", () => {
    expect(BUSINESS.phones).toEqual(["7975812875", "8971643938"]);
    expect(telLink(BUSINESS.phones[0])).toBe("tel:+917975812875");
    expect(telLink(BUSINESS.phones[1])).toBe("tel:+918971643938");
  });
  it("uses the supplied WhatsApp and email", () => {
    expect(whatsappLink()).toBe("https://wa.me/917975812875");
    expect(mailLink()).toBe("mailto:shuddhiprocare@gmail.com");
  });
  it("has exactly the nine requested services with distinct assets", () => {
    expect(SERVICES.map(s => s.name)).toEqual(["Deep Cleaning", "Glass Cleaning", "Building Glass Cleaning", "Facade Cleaning", "Silicone Work", "Floor Cleaning", "Carpet Cleaning", "Sofa Cleaning", "Office Wheelchair Cleaning"]);
    expect(new Set(SERVICES.map(s => s.image)).size).toBe(9);
  });
  it("preserves verified experience and availability", () => {
    expect(BUSINESS.experience).toBe("10 years");
    expect(BUSINESS.hours).toBe("Enquiries 24 hours");
  });
  it("keeps the requested slow video speed", () => {
    expect(HERO_PLAYBACK_RATE).toBe(0.7);
  });
});

describe("Enquiries", () => {
  const valid = { ...INITIAL, name: "Test Customer", phone: "7975812875", service: "Deep Cleaning", location: "Yelahanka", message: "2BHK kitchen" };
  it("rejects missing details, malformed phone and unknown service", () => {
    expect(Object.keys(validate(INITIAL))).toEqual(["name", "phone", "service"]);
    expect(validate({ ...valid, phone: "123", service: "Invented" })).toHaveProperty("phone");
    expect(validate({ ...valid, service: "Invented" })).toHaveProperty("service");
    expect(validate(valid)).toEqual({});
  });
  it("prepares the correct destination and message for user review", () => {
    const u = new URL(enquiryUrl(valid));
    expect(u.origin + u.pathname).toBe("https://wa.me/917975812875");
    expect(u.searchParams.get("text")).toContain("Service required: Deep Cleaning");
    expect(u.searchParams.get("text")).toContain("Details: 2BHK kitchen");
  });
});
