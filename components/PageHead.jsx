// Coloured band at the top of an inner page. plain: no colour, used by the policy pages.
import { Orbits } from "./Art";

export default function PageHead({ plain, children }) {
  return <div className={plain ? "ph plain" : "ph"}>{!plain && <Orbits />}<div className="w">{children}</div></div>;
}
