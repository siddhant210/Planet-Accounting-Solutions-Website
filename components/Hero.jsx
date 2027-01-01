import Link from "next/link";
import { hero } from "@/data/site";
import HeroScene from "./HeroScene";

export default function Hero() {
  return (
    <div className="hero"><div className="w">
      <h1>{hero.title} <em>{hero.highlight}</em>.</h1>
      <p>{hero.text}</p>
      <div className="hero-b"><Link className="btn" href="/#quote">Get a free quote</Link><Link className="btn g" href="/#products">View products &amp; prices</Link><Link className="hero-a" href="/#ai">Ask Planet AI</Link></div>
      <HeroScene />
    </div></div>
  );
}
