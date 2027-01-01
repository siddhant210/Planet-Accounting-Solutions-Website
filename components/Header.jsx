import Link from "next/link";
import { company, nav } from "@/data/site";
import ThemeToggle from "./ThemeToggle";
import NavLinks from "./NavLinks";
import SiteSearch from "./SiteSearch";
import MobileMenu from "./MobileMenu";
import SocialLinks from "./SocialLinks";
import { Go } from "./ButtonIcons";

export default function Header() {
  return (
    <>
      <div className="top"><div className="w">
        <span>{company.address}</span>
        <span className="top-r">
          <span><a data-place="top-bar" href={`tel:${company.phones[0].replace(/-/g, "")}`}>{company.phones[0]}</a> · <a href={`mailto:${company.email}`}>{company.email}</a></span>
          <SocialLinks variant="top" />
        </span>
      </div></div>
      <header><div className="w"><nav>
        <Link className="brand" href="/"><img src="/logo.png" alt={`${company.name} logo`} width="54" height="54" /><span>{company.name}<small>{company.tagline}</small></span></Link>
        <NavLinks items={nav} />
        <div className="nr">
          <SiteSearch />
          <Link className="btn s" href="/#quote">Free quote<Go /></Link>
          <ThemeToggle />
          <MobileMenu items={nav} />
        </div>
      </nav></div></header>
    </>
  );
}
