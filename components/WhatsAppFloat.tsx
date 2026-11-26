import { site } from "@/lib/site";

/** WhatsApp glyph (chat bubble) used in the booking buttons. */
export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

/** Floating WhatsApp booking button, bottom-right on every page. */
export default function WhatsAppFloat() {
  if (!site.phone) return null;
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Book on WhatsApp — ${site.phoneLabel}`}
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25d366] py-3 pr-5 pl-4 font-bold text-[#0b3d20] shadow-lg shadow-black/50 transition-transform hover:scale-105"
    >
      <WhatsAppIcon size={22} />
      <span className="text-sm tracking-wide">Book on WhatsApp</span>
    </a>
  );
}
