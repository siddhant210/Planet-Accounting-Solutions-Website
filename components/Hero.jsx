import { Fragment } from "react";
import Link from "next/link";
import { hero } from "@/data/site";
import HeroQuestions from "./HeroQuestions";
import HeroSilk from "./HeroSilk";
import { Go, GridIcon } from "./ButtonIcons";

const words = hero.title.split(" ");

export default function Hero() {
  return (
    <div className="hero"><HeroSilk /><div className="w">
      <div>
        <h1>
          {words.map((x, i) => <Fragment key={i}><span className="wd" style={{ animationDelay: `${i * 60}ms` }}>{x}</span> </Fragment>)}
          <span className="wd orb" style={{ animationDelay: `${words.length * 60}ms` }}><em>{hero.highlight}</em>.
            <svg viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="150" cy="50" rx="146" ry="40" pathLength="1" /></svg><i aria-hidden="true" />
          </span>
        </h1>
        <p>{hero.text}</p>
        <Link className="btn" href="/#quote">Get a free quote<Go /></Link> <Link className="btn g" href="/#products"><GridIcon />View products &amp; prices</Link>
      </div>
      <div className="ask">
        <h2>Ask a Tally question</h2>
        <p>Ask about Tally, GST or our products and get an instant answer from Planet AI.</p>
        <HeroQuestions questions={hero.questions} />
      </div>
    </div></div>
  );
}
