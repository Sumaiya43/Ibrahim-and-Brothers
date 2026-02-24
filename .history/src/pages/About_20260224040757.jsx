import PageHeader from "../components/PageHeader.jsx";
import "../styles/pages/about.css";

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A simple supplier you can rely on"
        subtitle="We focus on dependable stock, fair pricing, and straightforward service for wholesale and retail customers."
      />

      <section className="section section--alt">
        <div className="container threeCol">
          <div className="card">
            <h2 className="card__title">Reliable stock</h2>
            <p className="card__text">
              We prioritize essential items and consistent availability.
            </p>
          </div>
          <div className="card">
            <h2 className="card__title">Simple ordering</h2>
            <p className="card__text">
              Request a quote with your list — we respond with pricing and
              options.
            </p>
          </div>
          <div className="card">
            <h2 className="card__title">Customer-first</h2>
            <p className="card__text">
              Friendly, straightforward support for businesses and shoppers.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container twoCol">
          <div className="card card--soft">
            <h2 className="card__title">What we do</h2>
            <p className="card__text">
              We supply a range of essential categories for businesses and
              individuals. Our focus is quick communication and making ordering
              easy.
            </p>
            <ul className="list">
              <li>Wholesale supply for businesses & organizations</li>
              <li>Retail shopping for everyday needs</li>
              <li>Pickup and delivery options depending on order size</li>
            </ul>
          </div>

          <div className="card">
            <h2 className="card__title">Service area</h2>
            <p className="card__text">
              Based in Vancouver, BC. We support nearby areas depending on order
              type and logistics.
            </p>
            <div className="infoRows">
              <div className="infoRow">
                <span>Primary</span>
                <strong>Vancouver & nearby</strong>
              </div>
              <div className="infoRow">
                <span>Delivery</span>
                <strong>Quote-confirmed</strong>
              </div>
              <div className="infoRow">
                <span>Support</span>
                <strong>Email & phone</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
