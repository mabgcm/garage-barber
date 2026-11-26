/**
 * Garage Barber logo mark: scissors inside a gear ring — barber meets
 * garage. Drawn as pure SVG so it stays sharp at any size.
 */
export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Garage Barber logo"
    >
      <circle cx="32" cy="32" r="30" fill="#161719" stroke="#ff7a1a" strokeWidth="2.5" />
      <circle
        cx="32"
        cy="32"
        r="25.5"
        fill="none"
        stroke="#ede8df"
        strokeWidth="4"
        strokeDasharray="5.2 5.14"
        opacity="0.8"
      />
      <g stroke="#ede8df" strokeWidth="3.4" strokeLinecap="round">
        <line x1="24" y1="15" x2="38" y2="42" />
        <line x1="40" y1="15" x2="26" y2="42" />
      </g>
      <circle cx="22.5" cy="47" r="4.6" fill="none" stroke="#ede8df" strokeWidth="3" />
      <circle cx="41.5" cy="47" r="4.6" fill="none" stroke="#ede8df" strokeWidth="3" />
      <circle cx="32" cy="28.5" r="2.6" fill="#ff7a1a" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <LogoMark />
      <span className="leading-none">
        <span className="display block text-[26px] tracking-wide text-bone">
          Garage <span className="text-hazard">Barber</span>
        </span>
        <span className="mt-1 block text-[10px] font-semibold tracking-[0.3em] text-smoke uppercase">
          Barrie · Men Only
        </span>
      </span>
    </span>
  );
}
