import { useState } from "react";
import PageHeader from "../components/PageHeader.jsx";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    customerType: "Wholesale",
    message: "",
  });

  function onChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    alert("Request submitted! (Demo)\n\n" + JSON.stringify(form, null, 2));
    setForm({
      name: "",
      email: "",
      phone: "",
      customerType: "Wholesale",
      message: "",
    });
  }

  return (
    <div className="contactPage">
      <PageHeader
        eyebrow="Contact"
        title="Request a quote"
        subtitle="Send a short list of what you need. We’ll reply with pricing and availability."
      />

      <section className="section">
        <div className="container twoCol">
          <div>
            <div className="card card--soft">
              <h2 className="card__title">Contact details</h2>
              <div className="infoRows">
                <div className="infoRow">
                  <span>Email</span>
                  <strong>info@ibrahimandbrothers.com</strong>
                </div>
                <div className="infoRow">
                  <span>Phone</span>
                  <strong>+880 (171) 287-3539</strong>
                </div>
                <div className="infoRow">
                  <span>Hours</span>
                  <strong>Sat–Thu, 9am–10pm</strong>
                </div>
                <div className="infoRow">
                  <span>Location</span>
                  <strong>Sylhet, Sylhet Sadar - 3100, Bangladesh</strong>
                </div>
              </div>
            </div>

            <div className="noteCard">
              <div className="noteCard__title">Tip for faster quotes</div>
              <div className="noteCard__text">
                Include item names, quantities, and preferred brands if you have
                them. If not, just mention the category.
              </div>
            </div>
          </div>

          <form className="form card" onSubmit={onSubmit}>
            <div className="form__row">
              <label>
                Name
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  required
                />
              </label>

              <label>
                Customer Type
                <select
                  name="customerType"
                  value={form.customerType}
                  onChange={onChange}
                >
                  <option>Wholesale</option>
                  <option>Retail</option>
                </select>
              </label>
            </div>

            <div className="form__row">
              <label>
                Email
                <input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  type="email"
                  placeholder="you@email.com"
                  required
                />
              </label>

              <label>
                Phone (optional)
                <input
                  name="phone"
                  value={form.phone}
                  onChange={onChange}
                  placeholder="+1 (___) ___-____"
                />
              </label>
            </div>

            <label>
              What do you need?
              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                placeholder="Example: 10 cases of bottled water, 5 cartons of detergent, packaging bags..."
                rows={6}
                required
              />
            </label>

            <button className="btn btn--primary btn--full" type="submit">
              Submit Request
            </button>

            <p className="form__note">
              Demo submit (alert). Connect to email or backend when you’re
              ready.
            </p>
          </form>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section__head">
            <h2 className="section__title">What to include in your message</h2>
            <p className="section__sub">
              This helps us respond quickly and accurately.
            </p>
          </div>

          <div className="threeCol">
            <div className="card">
              <h3 className="card__title">Items</h3>
              <p className="card__text">
                Item names or category (e.g., cleaning supplies).
              </p>
            </div>
            <div className="card">
              <h3 className="card__title">Quantity</h3>
              <p className="card__text">Cases, units, or an estimate.</p>
            </div>
            <div className="card">
              <h3 className="card__title">Delivery / pickup</h3>
              <p className="card__text">
                Tell us your preference and location (if delivery).
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
