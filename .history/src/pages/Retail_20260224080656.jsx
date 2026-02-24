import { NavLink } from "react-router-dom";
import LogoImg from "../assets/ib-logo.png";
import PageHeader from "../components/PageHeader.jsx";

export default function Retail() {
  return (
    <>
      <PageHeader
        eyebrow="Retail"
        title="Everyday Essentials, Fair Prices"
        subtitle="Fast help, clear stock updates, and trusted products for daily needs."
        ctaText="Ask About Stock"
        ctaTo="/contact"
      />

      <section className="retailSplit section">
        <div className="container retailSplit__grid">
          <div className="retailSplit__content">
            <h2 className="retailSplit__title">
              Retail shopping should feel <u>simple</u> and reliable.
            </h2>
          </div>
          <div className="retailSplit__panel">
            <p className="retailSplit__text">
              We keep frequently used items ready and make it easy to confirm
              availability before you visit.
            </p>
            <p className="retailSplit__text">
              Our team focuses on straightforward support, quick answers, and
              practical alternatives when needed.
            </p>
          </div>
        </div>
      </section>

      <section className="retailValues section">
        <div className="container">
          <div className="retailValues__head">
            <h2>Why Retail Customers Choose Us</h2>
          </div>

          <div className="retailValues__grid">
            <article className="retailCard">
              <h3 className="retailCard__title">Fair Pricing</h3>
              <p className="retailCard__text">
                Honest prices on everyday essentials without confusion.
              </p>
            </article>
            <article className="retailCard">
              <h3 className="retailCard__title">Quick Availability Checks</h3>
              <p className="retailCard__text">
                Message us to confirm stock before you make the trip.
              </p>
            </article>
            <article className="retailCard">
              <h3 className="retailCard__title">Helpful Alternatives</h3>
              <p className="retailCard__text">
                If something is out, we suggest close replacement options
                quickly.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="retailQuote">
        <div className="container retailQuote__inner">
          <p className="retailQuote__text">
            “Our retail customers return because service stays consistent: clear
            communication, fair pricing, and practical support.”
          </p>
          <div className="retailQuote__founder">
            <img
              className="retailQuote__logo"
              src={LogoImg}
              alt="Ibrahim and Brothers logo"
            />
            <div>
              <div className="retailQuote__name">IBRAHIM &amp; BROTHERS</div>
              <div className="retailQuote__role">
                Retail Service • Sylhet, Bangladesh
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="retailCta section">
        <div className="container retailCta__box">
          <div>
            <div className="retailCta__small">Need something specific?</div>
            <h2 className="retailCta__title">Ask us before you visit</h2>
          </div>
          <NavLink className="btn btn--primary" to="/contact">
            Contact Retail Support
          </NavLink>
        </div>
      </section>
    </>
  );
}
