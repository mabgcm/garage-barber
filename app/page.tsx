import Image from "next/image";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { gallery, IMG } from "@/lib/images";
import { FAQS } from "@/lib/seo";
import { fullAddress, services, site } from "@/lib/site";

function SectionTitle({
  kicker,
  title,
}: {
  kicker: string;
  title: string;
}) {
  return (
    <div className="mb-10">
      <p className="text-xs font-bold tracking-[0.3em] text-hazard uppercase">
        {kicker}
      </p>
      <h2 className="display mt-2 text-5xl text-bone md:text-6xl">{title}</h2>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* ——— HERO ——— */}
      <section className="relative isolate overflow-hidden">
        <Image
          src={IMG.hero.src}
          alt={IMG.hero.alt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-asphalt via-asphalt/40 to-asphalt/70" />
        <div className="mx-auto flex max-w-6xl flex-col items-start px-4 pt-20 pb-24 md:px-8 md:pt-28">
          <div className="flex flex-wrap gap-2">
            <span className="tag text-bone">Men only</span>
            <span className="tag text-bone">Barrie, Ontario</span>
            <span className="tag text-bone">House calls +${site.houseCallFee}</span>
          </div>
          <h1 className="display mt-6 text-[19vw] leading-[0.85] text-bone sm:text-8xl md:text-[10rem]">
            Garage
            <br />
            <span className="text-hazard">Barber</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/90 md:text-xl">
            Real cuts, no salon fuss. {site.barberName} — {site.yearsExperience}{" "}
            years behind the chair — runs a men-only barbershop out of his
            garage in Barrie, and brings the chair to your home across Barrie
            &amp; area.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hazard flex items-center gap-2.5"
            >
              <WhatsAppIcon size={19} />
              Book on WhatsApp
            </a>
            <a href="#services" className="btn-ghost">
              Services &amp; Prices
            </a>
          </div>
          <p className="mt-4 text-sm font-semibold tracking-[0.14em] text-bone/80 uppercase">
            Call or WhatsApp:{" "}
            <a href={`tel:${site.phone}`} className="text-hazard underline underline-offset-4">
              {site.phoneLabel}
            </a>
          </p>
          <p className="mt-8 text-sm font-semibold tracking-[0.18em] text-smoke uppercase">
            {fullAddress} · {site.hoursLabel}
          </p>
        </div>
        <div className="hazard h-2 w-full" aria-hidden="true" />
      </section>

      {/* ——— QUICK FACTS STRIP ——— */}
      <section aria-label="Quick facts" className="border-b border-line bg-coal">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-line px-4 md:grid-cols-4 md:divide-x md:px-8">
          {[
            ["$30", "Haircut · Fade · Buzz"],
            ["7 days", "Open 10 AM – 8 PM"],
            ["+$10", "House call travel fee"],
            ["Cash · Card", "Both accepted"],
          ].map(([big, small]) => (
            <div key={small} className="px-2 py-7 text-center md:px-4">
              <dt className="order-2 mt-1 block text-[11px] font-semibold tracking-[0.2em] text-smoke uppercase">
                {small}
              </dt>
              <dd className="display text-4xl text-bone">{big}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ——— SERVICES ——— */}
      <section id="services" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 md:px-8">
        <SectionTitle kicker="The Menu" title="Services & Prices" />
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <article key={s.id} className="panel relative flex flex-col p-7">
              {s.badge && (
                <span className="absolute top-0 right-0 bg-hazard px-3 py-1 text-[11px] font-bold tracking-[0.18em] text-asphalt uppercase">
                  {s.badge}
                </span>
              )}
              <h3 className="display pr-20 text-3xl text-bone">{s.name}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-smoke">
                {s.description}
              </p>
              <p className="mt-6 flex items-end justify-between border-t border-line pt-5">
                <span className="text-xs font-semibold tracking-[0.2em] text-smoke uppercase">
                  At the garage
                </span>
                <span className="display text-5xl text-hazard">${s.price}</span>
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 border border-dashed border-line bg-coal px-5 py-4 text-sm leading-relaxed text-smoke">
          <strong className="text-bone">Every service is also available at your home</strong>{" "}
          — same price, plus a flat{" "}
          <strong className="text-hazard">${site.houseCallFee} travel fee</strong>{" "}
          anywhere in {site.serviceAreaLabel}. See{" "}
          <a href="#house-calls" className="font-semibold text-hazard underline underline-offset-4">
            House Calls
          </a>
          .
        </p>
      </section>

      {/* ——— HOUSE CALLS ——— */}
      <section id="house-calls" className="scroll-mt-28 border-y border-line bg-coal">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 md:grid-cols-2 md:px-8">
          <div className="relative min-h-72 overflow-hidden border border-line">
            <Image
              src={IMG.cut.src}
              alt={IMG.cut.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionTitle kicker="Mobile Barber" title="We Come to You" />
            <p className="-mt-4 leading-relaxed text-smoke">
              Can&apos;t get to the garage? {site.barberName} packs the full
              kit — clippers, shears, straight razor, hot towels — and sets up
              in your home. Same cut, same price, just add a flat{" "}
              <strong className="text-bone">
                ${site.houseCallFee} travel fee
              </strong>
              .
            </p>
            <ul className="mt-6 space-y-3 text-bone/90">
              {[
                "Serving Barrie & the surrounding Simcoe County area",
                "All services available at home — cuts, fades, beards, kids",
                "All you need is a chair and a power outlet",
                "Cash & card accepted on house calls too",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-hazard" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hazard mt-8 flex w-fit items-center gap-2.5"
            >
              <WhatsAppIcon size={19} />
              Book a House Call
            </a>
          </div>
        </div>
      </section>

      {/* ——— ABOUT ——— */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 md:px-8">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <SectionTitle kicker="The Barber" title={`Meet ${site.barberName}`} />
            <div className="-mt-4 space-y-4 leading-relaxed text-smoke">
              <p>
                {site.barberName} has been cutting hair for{" "}
                {site.yearsExperience} years. No franchise, no revolving door
                of chairs — one barber, one chair, and a garage in Barrie
                built for exactly one thing: a proper men&apos;s cut.
              </p>
              <p>
                Garage Barber is men-only, by design. Fades, classic cuts,
                beard work and hot towel shaves — done carefully, at a fair
                price, seven days a week. And if you can&apos;t come to the
                garage, the garage comes to you.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {[
                [`${site.yearsExperience} yrs`, "Experience"],
                ["7 days", "A week open"],
                ["1 chair", "Zero waiting room"],
              ].map(([big, small]) => (
                <div key={small} className="panel px-3 py-4 text-center">
                  <dd className="display text-3xl text-hazard">{big}</dd>
                  <dt className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-smoke uppercase">
                    {small}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative min-h-96 overflow-hidden border border-line">
            <Image
              src={IMG.about.src}
              alt={IMG.about.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ——— GALLERY ——— */}
      <section id="gallery" className="border-y border-line bg-coal">
        <div className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 md:px-8">
          <SectionTitle kicker="The Shop" title="Gallery" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {gallery.map((img) => (
              <div
                key={img.src}
                className="relative aspect-[4/3] overflow-hidden border border-line"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs tracking-[0.14em] text-smoke uppercase">
            Real photos of the garage coming soon.
          </p>
        </div>
      </section>

      {/* ——— VISIT ——— */}
      <section id="visit" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-20 md:px-8">
        <SectionTitle kicker="Find Us" title="Visit the Garage" />
        <div className="grid gap-5 md:grid-cols-3">
          <div className="panel p-7">
            <h3 className="display text-2xl text-bone">Address</h3>
            <address className="mt-3 leading-relaxed text-smoke not-italic">
              {site.brandName}
              <br />
              {site.address.street}
              <br />
              {site.address.city}, {site.address.province}
            </address>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hazard mt-6 !px-5 !py-2.5 !text-[13px]"
            >
              Get Directions
            </a>
            <p className="mt-5 leading-relaxed text-smoke">
              Book ahead on WhatsApp:{" "}
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-hazard underline underline-offset-4"
              >
                {site.phoneLabel}
              </a>
            </p>
          </div>
          <div className="panel p-7">
            <h3 className="display text-2xl text-bone">Hours</h3>
            <p className="mt-3 leading-relaxed text-smoke">
              Monday – Sunday
              <br />
              <span className="text-lg font-semibold text-bone">
                10:00 AM – 8:00 PM
              </span>
              <br />
              Open 7 days a week.
            </p>
          </div>
          <div className="panel p-7">
            <h3 className="display text-2xl text-bone">Good to Know</h3>
            <ul className="mt-3 space-y-2 leading-relaxed text-smoke">
              <li>Men &amp; boys only</li>
              <li>{site.paymentsLabel}</li>
              <li>
                House calls across {site.serviceAreaLabel} (+$
                {site.houseCallFee})
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ——— FAQ ——— */}
      <section id="faq" className="border-t border-line bg-coal">
        <div className="mx-auto max-w-4xl scroll-mt-28 px-4 py-20 md:px-8">
          <SectionTitle kicker="Questions" title="FAQ" />
          <div className="divide-y divide-line border border-line bg-asphalt">
            {FAQS.map(([q, a]) => (
              <details key={q} className="group px-6 py-5">
                <summary className="cursor-pointer list-none text-lg font-semibold text-bone marker:hidden">
                  {q}
                  <span className="float-right text-hazard transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-smoke">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
