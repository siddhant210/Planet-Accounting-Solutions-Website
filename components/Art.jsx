// Drawings used on the site. They follow the logo: three orbits in green, orange and gold.
// All are decoration, so screen readers skip them. Colours are in app/globals.css (.art).
const Svg = ({ box, className = "", children }) => <svg className={`art ${className}`} viewBox={box} aria-hidden="true" focusable="false">{children}</svg>;
const Bar = ({ x, y, w, h = 7, c = "ln" }) => <rect className={c} x={x} y={y} width={w} height={h} rx={h / 2} />;
const Tick = ({ x, y, s = 1, c = "no" }) => <path className={c} d={`M${x} ${y}l${4 * s} ${4 * s} ${8 * s}-${9 * s}`} fill="none" strokeWidth={2.4 * s} strokeLinecap="round" strokeLinejoin="round" />;

// A GST invoice page. x, y = top left corner
function Invoice({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className="pp" width="200" height="252" rx="10" />
      <rect className="gn" width="200" height="40" rx="10" /><rect className="gn" y="26" width="200" height="14" />
      <text className="tw" x="16" y="26" fontSize="15">Tax invoice</text>
      <Bar x={16} y={56} w={74} c="ink" /><Bar x={16} y={70} w={52} />
      <g className="ink">{[[0, 0], [2, 0], [4, 0], [1, 1], [3, 1], [0, 2], [2, 2], [3, 2], [4, 3], [1, 3], [0, 4], [2, 4], [4, 4]].map(([a, b]) => <rect key={`${a}${b}`} x={152 + a * 6} y={54 + b * 6} width="6" height="6" />)}</g>
      <path className="rule" d="M16 98h168" />
      {[112, 134, 156].map((v, i) => <g key={v}><Bar x={16} y={v} w={[88, 70, 96][i]} /><Bar x={146} y={v} w={38} c="ink" /></g>)}
      <path className="rule" d="M16 178h168" />
      <text className="tm" x="16" y="200" fontSize="12">CGST + SGST</text><text className="tm" x="184" y="200" fontSize="12" textAnchor="end">₹1,800</text>
      <text className="tx" x="16" y="230" fontSize="16">Total</text><text className="tx" x="184" y="230" fontSize="19" textAnchor="end">₹11,800</text>
    </g>
  );
}

export function HeroArt() {
  const ring = "M-262 0a262 100 0 1 0 524 0a262 100 0 1 0-524 0";
  const orbits = [[-32, "gn"], [32, "or"], [90, "gd"]];
  return (
    <Svg box="0 0 600 560" className="hero-art">
      <g transform="translate(300 280)">
        {orbits.map(([r, c]) => <path key={c} className={`o-${c}`} d={ring} transform={`rotate(${r})`} fill="none" strokeWidth="3" />)}
      </g>
      <Invoice x={200} y={150} />
      <g transform="translate(300 280)">
        {orbits.map(([r, c], i) => <g key={c} transform={`rotate(${r})`}><circle className={`${c} sat sat${i}`} r="10" /></g>)}
      </g>
      {/* WhatsApp message */}
      <g transform="translate(374 72)">
        <path className="wa-b" d="M12 0h176a12 12 0 0 1 12 12v72a12 12 0 0 1-12 12H26L8 110V90A12 12 0 0 1 0 80V12A12 12 0 0 1 12 0z" />
        <rect className="pp" x="12" y="12" width="176" height="44" rx="6" /><rect className="mr" x="20" y="20" width="24" height="28" rx="3" /><text className="tw" x="32" y="38" fontSize="9" textAnchor="middle">PDF</text>
        <text className="tx" x="54" y="32" fontSize="12">Invoice 0142</text><text className="tm" x="54" y="47" fontSize="11">Pay by UPI</text>
        <text className="wt" x="14" y="78" fontSize="13">Sent on WhatsApp</text><Tick x={166} y={74} c="tk" /><Tick x={173} y={74} c="tk" />
      </g>
      {/* Sales chart */}
      <g transform="translate(28 96)">
        <rect className="pp" width="150" height="116" rx="10" /><text className="tx" x="16" y="28" fontSize="13">Sales</text>
        {[[16, 30, "gn"], [40, 44, "gn"], [64, 36, "gn"], [88, 58, "gn"], [112, 66, "or"]].map(([x, h, c]) => <rect key={x} className={c} x={x} y={102 - h} width="18" height={h} rx="3" />)}
      </g>
      {/* Cloud */}
      <g transform="translate(392 372)">
        <path className="gd" d="M44 96a34 34 0 0 1-4-67.8A48 48 0 0 1 132 38a29 29 0 0 1 2 58z" />
        <text className="tx2" x="88" y="74" fontSize="15" textAnchor="middle">Tally on cloud</text>
      </g>
      {/* GST filed */}
      <g transform="translate(36 384)">
        <rect className="or" width="172" height="66" rx="10" /><circle className="pp" cx="34" cy="33" r="17" /><Tick x={28} y={34} s={1.05} c="tko" />
        <text className="tx2" x="62" y="30" fontSize="14">E-invoice</text><text className="tx2 thin" x="62" y="48" fontSize="13">IRN generated</text>
      </g>
    </Svg>
  );
}

// Large orbits for coloured bands
export const Orbits = () => (
  <Svg box="-300 -300 600 600" className="orbits">
    {[[-32, "gn"], [32, "or"], [90, "gd"]].map(([r, c]) => <ellipse key={c} className={`o-${c}`} rx="290" ry="112" transform={`rotate(${r})`} fill="none" strokeWidth="2.5" />)}
  </Svg>
);

// Pictures on the larger product and service tiles
export const art = {
  tss: (
    <Svg box="0 0 360 200">
      <rect className="pp" x="52" y="28" width="164" height="150" rx="10" /><path className="mr" d="M62 28h144a10 10 0 0 1 10 10v24H52V38a10 10 0 0 1 10-10z" />
      <text className="tw" x="134" y="51" fontSize="15" textAnchor="middle">TSS renewal</text>
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4].map((c) => r === 2 && c === 3 ? null : <rect key={`${r}${c}`} className="ln" x={68 + c * 28} y={76 + r * 24} width="18" height="14" rx="3" />))}
      <circle className="or" cx="161" cy="131" r="17" /><Tick x={155} y={132} c="tki" />
      <g transform="translate(196 92)"><rect className="gn" width="124" height="40" rx="8" /><text className="tw" x="62" y="25" fontSize="13" textAnchor="middle">GST returns</text></g>
      <g transform="translate(222 142)"><rect className="gd" width="112" height="40" rx="8" /><text className="tx2" x="56" y="25" fontSize="13" textAnchor="middle">New releases</text></g>
    </Svg>
  ),
  cloud: (
    <Svg box="0 0 360 200">
      <path className="gn" transform="translate(27 26) scale(.85)" d="M122 108a42 42 0 0 1-4-84A62 62 0 0 1 236 34a37 37 0 0 1 4 74z" />
      <path className="o-ink" d="M110 116v16M184 116v14M250 116v16" fill="none" strokeWidth="2.5" strokeDasharray="5 5" />
      <rect className="ink" x="42" y="130" width="112" height="56" rx="7" /><rect className="pp" x="49" y="137" width="98" height="42" rx="3" /><Bar x={57} y={146} w={44} c="or" /><Bar x={57} y={159} w={76} />
      <rect className="ink" x="168" y="128" width="32" height="58" rx="7" /><rect className="pp" x="172" y="134" width="24" height="44" rx="2" /><Bar x={176} y={142} w={16} h={5} c="gn" /><Bar x={176} y={153} w={12} h={5} />
      <rect className="ink" x="216" y="130" width="98" height="56" rx="7" /><rect className="pp" x="223" y="137" width="84" height="42" rx="3" />{[[232, 14], [248, 24], [264, 18], [280, 30]].map(([x, h]) => <rect key={x} className="gd" x={x} y={174 - h} width="10" height={h} rx="2" />)}
      <text className="tw" x="180" y="86" fontSize="17" textAnchor="middle">TallyPrime</text>
    </Svg>
  ),
  whatsapp: (
    <Svg box="0 0 360 200">
      <rect className="ink" x="112" y="14" width="136" height="220" rx="18" /><rect className="chat-bg" x="119" y="22" width="122" height="200" rx="12" /><path className="wa-d" d="M131 22h98a12 12 0 0 1 12 12v16H119V34a12 12 0 0 1 12-12z" />
      <circle className="pp" cx="134" cy="36" r="7" /><Bar x={146} y={33} w={48} c="pp" />
      <rect className="wa-b" x="138" y="60" width="96" height="62" rx="8" /><rect className="pp" x="145" y="67" width="82" height="30" rx="4" /><rect className="mr" x="150" y="72" width="16" height="20" rx="2" /><Bar x={172} y={75} w={44} h={6} c="ink" /><Bar x={172} y={86} w={28} h={5} /><Bar x={146} y={107} w={50} h={6} c="wa-d" /><Tick x={214} y={111} s={0.8} c="tk" />
      <rect className="pp" x="126" y="132" width="76" height="28" rx="8" /><text className="tx" x="164" y="150" fontSize="12" textAnchor="middle">Received</text>
      <g transform="translate(28 78)"><rect className="or" width="96" height="40" rx="8" /><text className="tx2" x="48" y="25" fontSize="13" textAnchor="middle">Statement</text></g>
      <g transform="translate(236 128)"><rect className="gd" width="98" height="40" rx="8" /><text className="tx2" x="49" y="25" fontSize="13" textAnchor="middle">Payment link</text></g>
    </Svg>
  ),
  "tally-customization": (
    <Svg box="0 0 360 200">
      <rect className="pp" x="34" y="22" width="176" height="200" rx="10" /><rect className="mr" x="50" y="38" width="38" height="38" rx="6" /><Bar x={100} y={42} w={92} c="ink" /><Bar x={100} y={58} w={60} />
      <rect className="o-or" x="44" y="90" width="156" height="42" rx="6" fill="none" strokeWidth="2.5" strokeDasharray="6 5" /><Bar x={56} y={102} w={70} /><Bar x={56} y={116} w={112} />
      {[148, 166, 184].map((y) => <g key={y}><Bar x={50} y={y} w={90} /><Bar x={164} y={y} w={30} c="ink" /></g>)}
      <g transform="translate(182 62)"><rect className="or" width="142" height="44" rx="8" /><text className="tx2" x="71" y="27" fontSize="14" textAnchor="middle">Your own field</text></g>
      <g transform="translate(226 126)"><rect className="gn" width="106" height="44" rx="8" /><text className="tw" x="53" y="27" fontSize="14" textAnchor="middle">Your layout</text></g>
    </Svg>
  ),
  "tally-integration": (
    <Svg box="0 0 360 200">
      <path className="o-ink" d="M180 100L70 46M180 100L70 156M180 100l112-54M180 100l112 56" fill="none" strokeWidth="2.5" strokeDasharray="5 5" />
      <circle className="gn" cx="180" cy="100" r="46" /><text className="tw" x="180" y="106" fontSize="17" textAnchor="middle">Tally</text>
      {[[18, 24, "or", "Website"], [18, 134, "gd", "CRM"], [240, 24, "gd", "Bank"], [240, 134, "or", "Billing app"]].map(([x, y, c, t]) => <g key={t} transform={`translate(${x} ${y})`}><rect className={c} width="102" height="42" rx="8" /><text className="tx2" x="51" y="26" fontSize="14" textAnchor="middle">{t}</text></g>)}
    </Svg>
  ),
};
