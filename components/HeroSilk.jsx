"use client";
// Slow silk movement behind the home page headline, in the green of the site. Loads after the page, the plain green shows until then.
import dynamic from "next/dynamic";
const Silk = dynamic(() => import("./bits/Silk"), { ssr: false });
export default function HeroSilk() {
  return <div className="silk" aria-hidden="true"><Silk color="#1a6a62" sheenColor="#7fd6c6" sheen={0.28} speed={3} scale={0.95} rotation={0.4} depth={0.45} glow={0.2} noiseIntensity={0.4} clickRipple={false} /></div>;
}
