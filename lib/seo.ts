/**
 * SEO + GEO foundation.
 *
 * - Full BarberShop (LocalBusiness) JSON-LD with the confirmed address,
 *   hours, payments and priced service catalog, so Google and AI answer
 *   engines can quote real facts.
 * - FAQPage schema that mirrors the visible FAQ section word-for-word in
 *   substance (GEO: answer engines lift these Q&As).
 * - Only confirmed facts are asserted. No phone (not yet supplied), no
 *   licence claims, no invented ratings/reviews.
 */
import type { Metadata } from "next";
import { IMG } from "@/lib/images";
import { services, site } from "@/lib/site";

export const ROUTES: Array<{
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
}> = [{ path: "/", changeFrequency: "weekly", priority: 1 }];

export const FAQS: Array<[string, string]> = [
  [
    "Where is Garage Barber located?",
    "Garage Barber is at 144 Dean Ave in Barrie, Ontario — a men-only barbershop run out of a home garage by Omer, a barber with 6 years of experience.",
  ],
  [
    "How do I book an appointment at Garage Barber?",
    "Message Omer on WhatsApp at +1 (705) 623-8894 to book — for a cut at the garage or a house call at your home.",
  ],
  [
    "How much does a haircut cost at Garage Barber?",
    "A haircut, skin fade or buzz cut costs $30. A beard trim or hot towel shave is $29, the hair + beard package is $40, and a kids cut for boys is $25.",
  ],
  [
    "Does Garage Barber do house calls?",
    "Yes. Omer offers a mobile barber service across Barrie and the surrounding Simcoe County area. House calls use the same service prices plus a flat $10 travel fee.",
  ],
  [
    "Is Garage Barber men only?",
    "Yes. Garage Barber is a barbershop for men and boys only — haircuts, fades, beard trims and hot towel shaves.",
  ],
  [
    "What are Garage Barber's opening hours?",
    "Garage Barber is open 7 days a week, from 10 AM to 8 PM.",
  ],
  [
    "What payment methods does Garage Barber accept?",
    "Cash and card are both accepted, at the garage and on house calls.",
  ],
];

export function pageMetadata(): Metadata {
  const title = `${site.brandName} — ${site.tagline}`;
  const description =
    "Men-only barbershop in Barrie, Ontario. Haircuts, skin fades & buzz cuts $30, beard trim & hot towel shave $29, hair + beard package $40, kids cuts $25. House calls across Barrie & area (+$10). Open 7 days, 10 AM–8 PM at 144 Dean Ave.";
  return {
    title,
    description,
    keywords: [
      "barber Barrie",
      "barbershop Barrie Ontario",
      "men's haircut Barrie",
      "skin fade Barrie",
      "beard trim Barrie",
      "hot towel shave Barrie",
      "mobile barber Barrie",
      "house call barber Simcoe",
      "kids haircut Barrie",
      "Garage Barber",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      url: site.url,
      siteName: site.brandName,
      locale: "en_CA",
      type: "website",
      images: [{ url: IMG.hero.src, alt: IMG.hero.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [IMG.hero.src],
    },
    robots: { index: true, follow: true },
    other: {
      "geo.region": "CA-ON",
      "geo.placename": "Barrie",
    },
  };
}

export function barberShopSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    "@id": `${site.url}/#barbershop`,
    name: site.brandName,
    url: site.url,
    image: IMG.hero.src,
    description:
      "Men-only barbershop in a home garage in Barrie, Ontario, run by barber Omer (6 years of experience). Haircuts, skin fades, beard trims and hot towel shaves, plus house calls across Barrie & area.",
    priceRange: "$25–$40",
    telephone: site.phone,
    currenciesAccepted: "CAD",
    paymentAccepted: "Cash, Credit Card, Debit Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.provinceCode,
      addressCountry: site.address.countryCode,
    },
    hasMap: site.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: site.opens,
        closes: site.closes,
      },
    ],
    areaServed: site.serviceArea.map((name) => ({ "@type": "Place", name })),
    founder: {
      "@type": "Person",
      name: site.barberName,
      jobTitle: "Barber",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Barber services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        priceCurrency: "CAD",
        price: s.price,
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.description,
          provider: { "@id": `${site.url}/#barbershop` },
          areaServed: "Barrie & area",
        },
      })),
    },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Men only", value: "Yes" },
      {
        "@type": "PropertyValue",
        name: "House call travel fee (CAD)",
        value: site.houseCallFee,
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.brandName,
    url: site.url,
    inLanguage: "en-CA",
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
