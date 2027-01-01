import Link from "next/link";
import { hero } from "@/data/site";
import { HeroArt } from "./Art";
import HeroQuestions from "./HeroQuestions";

export default function Hero() {
  return (
    <div className="hero"><div className="w">
      <div>
        <h1>{hero.title} <em>{hero.highlight}</em>.</h1>
        <p>{hero.text}</p>
        <Link className="btn" href="/#quote">Get a free quote</Link> <Link className="btn g" href="/#products">View products &amp; prices</Link>
      </div>
      <HeroArt />
      <div className="ask">
        <div><h2>Ask a Tally question</h2>
        <p>Ask about Tally, GST or our products and get an instant answer from Planet AI.</p></div>
        <div><HeroQuestions questions={hero.questions} /></div>
      </div>
    </div></div>
  );
}
