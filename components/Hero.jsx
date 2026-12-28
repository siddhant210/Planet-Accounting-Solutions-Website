import Link from "next/link";
import { hero } from "@/data/site";
import HeroQuestions from "./HeroQuestions";

export default function Hero() {
  return (
    <div className="hero"><div className="ring"></div><div className="w">
      <div>
        <p className="hey">{hero.eyebrow}</p>
        <h1>{hero.title} <em>{hero.highlight}</em>.</h1>
        <p>{hero.text}</p>
        <Link className="btn" href="/#quote">Get a free quote</Link> <Link className="btn g" href="/#products">View products &amp; prices</Link>
        <div className="bar"><i style={{ background: "var(--or)" }}></i><i style={{ background: "var(--gr)" }}></i><i style={{ background: "var(--tl)" }}></i></div>
      </div>
      <div className="ask">
        <h3><span className="dot"></span>Planet AI assistant</h3>
        <p>Ask about Tally, GST or our products and get an instant answer.</p>
        <HeroQuestions questions={hero.questions} />
      </div>
    </div></div>
  );
}
