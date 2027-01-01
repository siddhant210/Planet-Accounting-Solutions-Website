// Drawings used on the site. They use one accent colour on neutral tones. The orbits come from the logo.
// All are decoration, so screen readers skip them. Colours are in app/globals.css (.art).
const Svg = ({ box, className = "", children }) => <svg className={`art ${className}`} viewBox={box} aria-hidden="true" focusable="false">{children}</svg>;
const Bar = ({ x, y, w, h = 7, c = "ln" }) => <rect className={c} x={x} y={y} width={w} height={h} rx={h / 2} />;
const Tick = ({ x, y, s = 1, c = "no" }) => <path className={c} d={`M${x} ${y}l${4 * s} ${4 * s} ${8 * s}-${9 * s}`} fill="none" strokeWidth={2.4 * s} strokeLinecap="round" strokeLinejoin="round" />;

// Large orbits for coloured bands
export const Orbits = () => (
  <Svg box="-300 -300 600 600" className="orbits">
    {[[-32, ""], [32, "hot"], [90, ""]].map(([r, c]) => <ellipse key={r} className={c} rx="290" ry="112" transform={`rotate(${r})`} fill="none" strokeWidth="2.5" />)}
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
