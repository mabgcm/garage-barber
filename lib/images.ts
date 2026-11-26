/**
 * Stock photography (Unsplash) — placeholders until Omer's real shop
 * photos are supplied. Swap the URLs here and nowhere else.
 */
export type SiteImage = { src: string; alt: string };

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;

export const IMG = {
  hero: {
    src: u("photo-1585747860715-2ba37e788b70", 2000),
    alt: "Barbershop chairs and mirrors — Garage Barber, Barrie",
  },
  cut: {
    src: u("photo-1503951914875-452162b0f3f1"),
    alt: "Barber giving a man a precision haircut with clippers",
  },
  beard: {
    src: u("photo-1599351431202-1e0f0137899a"),
    alt: "Barber trimming a client's beard",
  },
  about: {
    src: u("photo-1605497788044-5a32c7078486"),
    alt: "Barber at work on a client's haircut",
  },
  tools: {
    src: u("photo-1621605815971-fbc98d665033"),
    alt: "Straight razor and barber tools on a workbench",
  },
  detail: {
    src: u("photo-1512690459411-b9245aed614b"),
    alt: "Barber tools laid out ready for the next cut",
  },
} satisfies Record<string, SiteImage>;

export const gallery: SiteImage[] = [
  IMG.hero,
  IMG.cut,
  IMG.beard,
  IMG.about,
  IMG.tools,
  IMG.detail,
];
