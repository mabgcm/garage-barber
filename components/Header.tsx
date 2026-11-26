import Link from "next/link";
import Logo from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { site } from "@/lib/site";

const NAV = [
  { href: "#services", label: "Services & Prices" },
  { href: "#house-calls", label: "House Calls" },
  { href: "#about", label: "About Omer" },
  { href: "#gallery", label: "Gallery" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-asphalt/92 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link href="/" aria-label="Garage Barber — home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-semibold tracking-[0.14em] text-smoke uppercase transition-colors hover:text-bone"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <span className="tag hidden text-bone md:inline-block">
            {site.hoursLabel}
          </span>
          <a
            href={site.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-hazard flex items-center gap-2 !px-5 !py-2.5 !text-[13px]"
          >
            <WhatsAppIcon size={16} />
            Book Now
          </a>
        </div>
      </div>
      <div className="hazard h-1.5 w-full" aria-hidden="true" />
    </header>
  );
}
