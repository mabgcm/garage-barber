/**
 * Garage Barber — single source of truth for business facts.
 * Every value here was confirmed by the owner (via Matt, 2026-11-26).
 * Do NOT add facts that were not confirmed (no licence claims, no phone
 * number yet — Omer's number is still to be supplied).
 */
export const site = {
  brandName: "Garage Barber",
  url: "https://garagebarber.ca",
  tagline: "Men's Haircuts, Fades & Hot Towel Shaves in Barrie",
  barberName: "Omer",
  yearsExperience: 6,
  menOnly: true,

  address: {
    street: "144 Dean Ave",
    city: "Barrie",
    province: "Ontario",
    provinceCode: "ON",
    country: "Canada",
    countryCode: "CA",
  },

  /** Open every day, 10:00–20:00. */
  opens: "10:00",
  closes: "20:00",
  hoursLabel: "Open 7 days · 10 AM – 8 PM",

  /** House calls: same service prices + this flat travel fee. */
  houseCallFee: 10,
  serviceAreaLabel: "Barrie & area (Simcoe County)",
  serviceArea: ["Barrie", "Innisfil", "Springwater", "Essa", "Oro-Medonte", "Simcoe County"],

  payments: ["Cash", "Card"],
  paymentsLabel: "Cash & card accepted",

  /** Omer's mobile — also his WhatsApp. Source: Matt's contacts
   *  ("Omer", 705 = Barrie/Simcoe), added 2026-11-26 on Matt's order. */
  phone: "+17056238894",
  phoneLabel: "+1 (705) 623-8894",
  whatsappUrl:
    "https://wa.me/17056238894?text=" +
    encodeURIComponent(
      "Hi Omer, I'd like to book an appointment at Garage Barber.",
    ),

  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=144+Dean+Ave+Barrie+ON",
} as const;

export type Service = {
  id: string;
  name: string;
  shortName: string;
  description: string;
  price: number;
  badge?: string;
};

export const services: Service[] = [
  {
    id: "haircut",
    name: "Haircut / Skin Fade / Buzz Cut",
    shortName: "Haircut & Fades",
    description:
      "Classic cut, skin fade or buzz cut — consultation, cut, wash-down and style finish. One price, whatever your cut.",
    price: 30,
  },
  {
    id: "beard",
    name: "Beard Trim / Hot Towel Shave",
    shortName: "Beard & Hot Towel Shave",
    description:
      "Beard shaping and line-up, or a traditional hot towel shave with a straight razor finish.",
    price: 29,
  },
  {
    id: "full-works",
    name: "Hair + Beard Package",
    shortName: "The Full Works",
    description:
      "The complete job: full haircut or fade plus beard trim or hot towel shave. Walk out sorted in one visit.",
    price: 40,
    badge: "Best value",
  },
  {
    id: "kids",
    name: "Kids Cut (Boys)",
    shortName: "Kids Cut",
    description:
      "Patient, unhurried cuts for young gentlemen. Same chair, same care, smaller price.",
    price: 25,
  },
];

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.province}`;
