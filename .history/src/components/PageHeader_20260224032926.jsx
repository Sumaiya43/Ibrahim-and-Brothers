import { NavLink } from "react-router-dom";
import "../styles/components/page-header.css";

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  ctaText = "Request a Quote",
  ctaTo = "/contact",
}) {
  return (
    <section className="pageHeader">
      <div className="container pageHeader__inner">
        <div>
          {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
          <h1 className="pageHeader__title">{title}</h1>
          {subtitle ? <p className="pageHeader__sub">{subtitle}</p> : null}
        </div>
        <div className="pageHeader__cta">
          <NavLink className="btn btn--primary" to={ctaTo}>
            {ctaText}
          </NavLink>
        </div>
      </div>
    </section>
  );
}
