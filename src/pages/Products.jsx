import { NavLink } from "react-router-dom";
import PageHeader from "../components/PageHeader.jsx";

const categories = [
  { title: "Grocery & Pantry", desc: "Bulk staples, everyday essentials." },
  { title: "Snacks & Beverages", desc: "Popular items for retail and resale." },
  { title: "Cleaning & Household", desc: "Home and business supplies." },
  { title: "Packaging Supplies", desc: "Bags, containers, wrap, and more." },
  { title: "Restaurant Supplies", desc: "Items for kitchens and food service." },
  { title: "Personal Care", desc: "Daily-use personal products." },
];

export default function Products() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Browse categories"
        subtitle="Choose a category and request pricing. If you already have a list, send it in the quote form."
      />

      <section className="section">
        <div className="container">
          <div className="grid">
            {categories.map((c) => (
              <article key={c.title} className="card">
                <h3 className="card__title">{c.title}</h3>
                <p className="card__text">{c.desc}</p>
                <NavLink className="card__link" to="/contact">
                  Ask for pricing →
                </NavLink>
              </article>
            ))}
          </div>

          <div className="divider" />

          <div className="twoCol">
            <div className="card card--soft">
              <h3 className="card__title">Wholesale buyers</h3>
              <p className="card__text">
                Send your item list with quantities. We reply with pricing, availability, and pickup/delivery options.
              </p>
              <NavLink className="btn btn--primary" to="/contact">
                Request wholesale pricing
              </NavLink>
            </div>

            <div className="card card--soft">
              <h3 className="card__title">Retail shoppers</h3>
              <p className="card__text">
                Want to confirm stock before visiting? Message us — we’ll help quickly.
              </p>
              <NavLink className="btn btn--ghost" to="/contact">
                Ask about an item
              </NavLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
