import { site } from "./config";

const TOOTH = "M20 5.4c-3-2.6-9.6-2.7-10.6 3-.8 4.7 2 6.6 2.9 11.2.5 2.9 1.1 5.4 2.9 5.4 2.6 0 1.9-7.4 4.8-7.4s2.2 7.4 4.8 7.4c1.8 0 2.4-2.5 2.9-5.4.9-4.6 3.7-6.5 2.9-11.2-1-5.7-7.6-5.6-10.6-3z";

export function Logo() {
  if (site.logo) return <img src={site.logo} alt={site.name} height={44} className="logo-img" />;
  return (
    <span className="logo">
      <svg viewBox="8 2 24 24" width="34" height="34" aria-hidden="true">
        <path d={TOOTH} fill="currentColor" />
      </svg>
      <span>
        <b>{site.logoWords[0]}</b> <i>{site.logoWords[1]}</i>
      </span>
    </span>
  );
}

// Upper teeth seen from below: fourteen shapes on a horseshoe curve, back left to back right.
const SIZE = [47, 47, 45, 39, 38, 37, 41, 41, 37, 38, 39, 45, 47, 47];
const ARCH = SIZE.map((w, i) => {
  const a = ((i - 6.5) / 6.5) * 1.72;
  const x = 230 + 158 * Math.sin(a) * (1 + 0.05 * Math.abs(a));
  const y = 236 - 178 * Math.cos(a);
  return { x: +x.toFixed(1), y: +y.toFixed(1), turn: +((a * 180) / Math.PI).toFixed(1), w, d: w > 42 ? 46 : w > 38 ? 34 : 30 };
});
export function Arch({ on }: { on: readonly number[] }) {
  return (
    <svg className="arch" viewBox="0 0 460 330" role="img" aria-label={`Diagram of the upper teeth with ${on.length === ARCH.length ? "all teeth" : on.length === 1 ? "one tooth" : `${on.length} teeth`} highlighted`}>
      <path className="gum" d="M52 292C30 130 118 34 230 34s200 96 178 258" />
      {ARCH.map((t, i) => (
        <g key={i} transform={`translate(${t.x} ${t.y}) rotate(${t.turn})`}>
          <g className={"tooth" + (on.includes(i) ? " on" : "")} style={{ transitionDelay: `${i * 18}ms` }}>
            <rect x={-t.w / 2} y={-t.d / 2} width={t.w} height={t.d} rx={t.w > 42 ? 15 : 12} />
            {t.w > 42 && <path d={`M${-t.w / 4} 0h${t.w / 2}M0 ${-t.d / 4}v${t.d / 2}`} />}
            {(i === 3 || i === 10 || i === 4 || i === 9) && <path d={`M${-t.w / 4} 0h${t.w / 2}`} />}
          </g>
        </g>
      ))}
    </svg>
  );
}

// Front teeth for the before and after slider. Drawn, not photographed: a demo has no patients to show.
const FRONT = [
  { w: 44, h: 76, skew: [9, 7], lift: 8 },
  { w: 52, h: 96, skew: [-11, -9], lift: -7 },
  { w: 58, h: 92, skew: [13, 5], lift: 9 },
  { w: 72, h: 112, skew: [-7, -6], lift: 0 },
  { w: 72, h: 112, skew: [8, 9], lift: 7 },
  { w: 58, h: 92, skew: [-14, -4], lift: -6 },
  { w: 52, h: 96, skew: [10, 8], lift: 8 },
  { w: 44, h: 76, skew: [-8, -7], lift: 2 },
];
export function Smile({ kind, state }: { kind: string; state: "before" | "after" }) {
  const crooked = kind === "aligners" && state === "before";
  const tooth = kind === "whitening" && state === "before" ? "#e3cd93" : kind === "whitening" ? "#fdfcf8" : "#f6f0e0";
  const shade = kind === "whitening" && state === "before" ? "#c9ab66" : "#ddd6c4";
  let x = 300 - FRONT.reduce((s, t) => s + t.w + 2, 0) / 2;
  return (
    <svg viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="340" fill="#d9a08c" />
      <path d="M0 0h600v120C470 60 130 60 0 120z" fill="#c98876" />
      <path d="M62 150C140 92 230 84 300 100c70-16 160-8 238 50-60 112-150 150-238 150S122 262 62 150z" fill="#4b1e1f" />
      <path d="M78 152c80-52 154-58 222-44 68-14 142-8 222 44-60 10-140 12-222 12s-162-2-222-12z" fill="#d98a84" />
      <clipPath id={`mouth-${state}`}>
        <path d="M62 150C140 92 230 84 300 100c70-16 160-8 238 50-60 112-150 150-238 150S122 262 62 150z" />
      </clipPath>
      <g clipPath={`url(#mouth-${state})`}>
      {FRONT.map((t, i) => {
        const left = x;
        x += t.w + 2;
        const y = 124 + Math.abs(i - 3.5) * 5 - 6 + (crooked ? t.lift : 0);
        const w = crooked ? t.w + 5 : t.w;
        return (
          <g key={i} transform={`rotate(${crooked ? t.skew[0] : 0} ${left + t.w / 2} ${y + 20})`}>
            <path d={`M${left + 4} ${y + 12}q${w / 2 - 4}-22 ${w - 8} 0l3 ${t.h - 30}q0 16-${w / 2 - 1} 16t-${w / 2 - 1}-16z`} fill={tooth} stroke={shade} strokeWidth="1.5" />
            <path d={`M${left + w * 0.28} ${y + 18}q-3 ${t.h * 0.3} 0 ${t.h * 0.5}`} stroke="#fff" strokeOpacity={kind === "whitening" && state === "before" ? 0.25 : 0.8} strokeWidth="4" strokeLinecap="round" fill="none" />
          </g>
        );
      })}
      </g>
      <path d="M62 150c60 112 150 150 238 150s178-38 238-150c-46 76-140 116-238 116S108 226 62 150z" fill="#b96f66" />
      <path d="M40 146C130 78 230 66 300 88c70-22 170-10 260 58-90-46-180-52-260-36-80-16-170-10-260 36z" fill="#b96f66" />
    </svg>
  );
}

/** A simple drawn street plan, so the demo needs no map service. Swap for an embedded map on a live site. */
export function StreetMap() {
  return (
    <svg className="street" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Street plan: the clinic is on Banyan Lane, between 12th Main and the park, close to the metro station">
      <rect width="600" height="420" fill="var(--mist)" />
      <path d="M390 0h210v150H390z" fill="#c9d6c3" />
      <g stroke="#fff" fill="none">
        <path d="M-10 170h620" strokeWidth="30" />
        <path d="M-10 330h620" strokeWidth="18" />
        <path d="M370-10v440" strokeWidth="24" />
        <path d="M150-10v440M250 170v160M500 170v260" strokeWidth="14" />
      </g>
      <path d="M-10 170h620" stroke="var(--sage)" strokeWidth="3" strokeDasharray="12 9" />
      <g fontSize="15" fill="var(--ink)" fontFamily="var(--body)">
        <text x="430" y="82">Park</text>
        <text x="22" y="160">Metro line</text>
        <text x="392" y="318">Banyan Lane</text>
        <text transform="translate(362 60) rotate(-90)" textAnchor="middle">12th Main</text>
      </g>
      <circle cx="150" cy="170" r="11" fill="#fff" stroke="var(--forest)" strokeWidth="4" />
      <text x="166" y="200" fontSize="15" fill="var(--ink)" fontFamily="var(--body)">Metro station</text>
      <g transform="translate(300 292)">
        <path d="M0 26C-16 6-24-6-24-20a24 24 0 0 1 48 0C24-6 16 6 0 26z" fill="var(--forest)" />
        <path d={TOOTH} transform="translate(-20 -34)" fill="var(--ivory)" />
      </g>
    </svg>
  );
}
