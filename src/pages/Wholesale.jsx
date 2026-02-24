import { NavLink } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";

export default function Wholesale() {
  return (
    <>
      <PageHeader
        eyebrow="Wholesale"
        title="Bulk supply for businesses"
        subtitle="For restaurants, stores, offices, and resellers. Quote-based pricing and dependable stock."
        ctaText="Open a Wholesale Request"
        ctaTo="/contact"
      />

      <section className="section section--alt">
        <div className="container twoCol">
          <div className="card">
            <h2 className="card__title">What you get</h2>
            <ul className="list">
              <li>Bulk pricing and consistent supply</li>
              <li>Business accounts and repeat ordering</li>
              <li>Pickup or delivery options based on order size</li>
              <li>Simple communication — email or phone</li>
            </ul>
          </div>

          <div className="card">
            <h2 className="card__title">How to request pricing</h2>
            <ol className="steps">
              <li>Send your item list (brands + quantities if possible)</li>
              <li>We reply with pricing and availability</li>
              <li>Confirm pickup or delivery</li>
            </ol>

            <div className="infoRows">
              <div className="infoRow">
                <span>Ideal for</span>
                <strong>Business buyers</strong>
              </div>
              <div className="infoRow">
                <span>Response time</span>
                <strong>Same / next business day</strong>
              </div>
              <div className="infoRow">
                <span>Minimum order</span>
                <strong>Depends on items</strong>
              </div>
            </div>

            <div className="spacerTop">
              <NavLink className="btn btn--primary btn--full" to="/contact">
                Request a Quote
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">Common wholesale needs</h2>
            <p className="section__sub">
              If you’re not sure what to send, just mention the category and rough quantity.
            </p>
          </div>

          <div className="grid">
            {[
              ["Bulk pantry items", "Rice, flour, oil, canned goods, spices."],
              ["Cleaning supplies", "Detergents, paper goods, sanitizers."],
              ["Packaging", "Containers, wrap, bags, labels."],
              ["Beverages", "Water, juices, soft drinks, tea/coffee."],
              ["Restaurant supplies", "Kitchen essentials and disposables."],
              ["Personal care", "Daily-use items and bulk packs."],
            ].map(([t, d]) => (
              <div className="card" key={t}>
                <h3 className="card__title">{t}</h3>
                <p className="card__text">{d}</p>
                <NavLink className="card__link" to="/contact">
                  Ask for pricing →
                </NavLink>
              </div>
            ))}
          </div>

          <div className="ctaBar">
            <div>
              <div className="ctaBar__title">Need help building a list?</div>
              <div className="ctaBar__text">Send your category + budget range — we’ll suggest options.</div>
            </div>
            <NavLink className="btn btn--ghost" to="/contact">
              Contact us
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}
