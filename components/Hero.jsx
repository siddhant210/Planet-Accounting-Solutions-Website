import { Fragment } from "react";
import Link from "next/link";
import { hero, stats } from "@/data/site";
import Sky from "./Sky";

const words = `${hero.title} ${hero.highlight}.`.split(" ");

export default function Hero() {
  return (
    <div className="hero">
      <Sky />
      <div className="w">
        <h1>{words.map((x, i) => <Fragment key={i}>{i > 0 && " "}<span style={{ animationDelay: `${i * 60}ms` }}>{x}</span></Fragment>)}</h1>
        <p>{hero.text}</p>
        <div className="hero-b"><Link className="btn" href="/#quote">Get a free quote</Link><Link className="btn g" href="/#products">View products &amp; prices</Link><Link className="hero-a" href="/#ai">Ask Planet AI</Link></div>
        <ul className="glass">{stats.map((s) => <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>)}</ul>
      </div>
    </div>
  );
}
