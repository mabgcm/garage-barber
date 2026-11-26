import Logo from "@/components/Logo";
import { fullAddress, services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <div className="hazard h-1.5 w-full" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-smoke">
            A men-only barbershop in a home garage in Barrie, Ontario — plus
            house calls across Barrie &amp; area.
          </p>
        </div>
        <nav aria-label="Services">
          <h3 className="display text-lg text-bone">Services</h3>
          <ul className="mt-3 space-y-2 text-sm text-smoke">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#services" className="hover:text-hazard">
                  {s.name} — ${s.price}
                </a>
              </li>
            ))}
            <li>
              <a href="#house-calls" className="hover:text-hazard">
                House calls — +${site.houseCallFee} travel fee
              </a>
            </li>
          </ul>
        </nav>
        <div>
          <h3 className="display text-lg text-bone">Find the Garage</h3>
          <address className="mt-3 text-sm leading-relaxed text-smoke not-italic">
            {fullAddress}
            <br />
            {site.hoursLabel}
            <br />
            {site.paymentsLabel}
            <br />
            WhatsApp:{" "}
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-hazard hover:text-bone">
              {site.phoneLabel}
            </a>
          </address>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-semibold text-hazard underline underline-offset-4 hover:text-bone"
          >
            Get directions →
          </a>
        </div>
      </div>
      <div className="border-t border-line px-4 py-5 text-center text-xs tracking-[0.18em] text-smoke uppercase">
        © {new Date().getFullYear()} {site.brandName} · Barrie, Ontario · Men
        only
      </div>
    </footer>
  );
}
