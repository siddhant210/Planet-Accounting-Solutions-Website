// Top of an inner page, with the planet behind it. plain: no picture, used by the policy pages.
export default function PageHead({ plain, children }) {
  return <div className={plain ? "ph plain" : "ph"}><div className="w">{children}</div></div>;
}
