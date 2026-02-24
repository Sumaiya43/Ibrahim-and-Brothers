import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import LogoImg from "../assets/ib-logo.png";

export default function Home() {
  const heroRef = useRef(null);
  const heroInnerRef = useRef(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const heroInnerEl = heroInnerRef.current;
    if (!heroEl || !heroInnerEl) return;

    let rafId = 0;
    const stickyTopPx = 92;

    const updateHeroScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const heroTop = heroEl.getBoundingClientRect().top + scrollY;
      const heroRange = Math.max(heroEl.offsetHeight * 0.9, 1);
      const progress = Math.min(
        Math.max((scrollY - heroTop) / heroRange, 0),
        1,
      );
      const eased = 1 - Math.pow(1 - progress, 3);
      const maxShift = Math.max(
        heroEl.offsetHeight - heroInnerEl.offsetHeight - stickyTopPx,
        0,
      );
      const shiftPx = eased * maxShift;
      heroEl.style.setProperty("--hero-scroll", eased.toFixed(3));
      heroEl.style.setProperty("--hero-shift", `${shiftPx.toFixed(2)}px`);
      rafId = 0;
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateHeroScroll);
    };

    updateHeroScroll();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="heroFull" ref={heroRef}>
        <div className="container heroFull__inner" ref={heroInnerRef}>
          <div className="heroFull__kicker">Sylhet, Bangladesh</div>
          <h1 className="heroFull__title">IBRAHIM &amp; BROTHERS</h1>
          <p className="heroFull__subtitle">Wholesale &amp; Retail Supplies</p>

          <div className="heroFull__actions">
            <NavLink className="btn btn--primary" to="/products">
              Browse Products
            </NavLink>
            <NavLink className="btn btn--ghost" to="/contact">
              Request a Quote
            </NavLink>
          </div>
        </div>
      </section>

      {/* SPLIT STATEMENT */}
      <section className="split">
        <div className="split__grid">
          <div>
            <h2 className="split__title">
              Your business deserves <u>more</u> than a supplier.
            </h2>
            <p className="split__text">
              We support restaurants, groceries, and local businesses with
              dependable stock, clear communication, and pricing you can plan
              around.
            </p>
            <p className="split__text">
              For retail customers, we keep everyday essentials simple: fair
              prices, clean packaging, and fast pickup.
            </p>
          </div>

          <div className="split__panel" aria-hidden="true" />
        </div>
      </section>

      {/* OVAL BANNER */}
      <section className="ovalBanner">
        <div className="container">
          <div className="oval">
            <span className="oval__arrow" aria-hidden="true" />
            <div>
              <div className="oval__small">With Ibrahim &amp; Brothers</div>
              <h2 className="oval__title">
                Supply works best when your vendor acts like a true partner.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values">
        <div className="container">
          <div className="sectionTitle">
            <div className="sectionTitle__pill">
              <h2>Our Core Values Guide Every Order</h2>
            </div>
          </div>

          <div className="values__grid">
            <div className="valueCard">
              <div className="valueCard__kicker">Core Value</div>
              <div className="valueCard__title">Quality First</div>
              <p className="valueCard__text">
                We source products that meet consistent standards so you can
                serve customers with confidence.
              </p>
            </div>

            <div className="valueCard">
              <div className="valueCard__kicker">Core Value</div>
              <div className="valueCard__title">Clear Communication</div>
              <p className="valueCard__text">
                Straight answers on availability, lead times, substitutions, and
                pricing—no surprises.
              </p>
            </div>

            <div className="valueCard">
              <div className="valueCard__kicker">Core Value</div>
              <div className="valueCard__title">Reliable Fulfillment</div>
              <p className="valueCard__text">
                Organized picking, careful packing, and on-time pickup or
                delivery options based on order size.
              </p>
            </div>

            <div className="valueCard">
              <div className="valueCard__kicker">Core Value</div>
              <div className="valueCard__title">Fair Pricing</div>
              <p className="valueCard__text">
                Transparent wholesale rates for businesses and fair retail
                pricing for walk-in customers.
              </p>
            </div>

            <div className="valueCard">
              <div className="valueCard__kicker">Core Value</div>
              <div className="valueCard__title">Accountability</div>
              <p className="valueCard__text">
                If something isn’t right, we fix it quickly and follow through
                until it’s resolved.
              </p>
            </div>

            <div className="valueCard">
              <div className="valueCard__kicker">Core Value</div>
              <div className="valueCard__title">Respect Always</div>
              <p className="valueCard__text">
                We value long-term relationships with customers, partners, and
                our community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUOTE / TESTIMONIAL BAND */}
      <section className="quoteBand">
        <div className="container quoteBand__inner">
          <div className="quoteMark" aria-hidden="true">
            <p className="quoteText">
              “ Our goal with every order is to communicate clearly and deliver
              results beyond what’s expected. We stay proactive, honest, and
              respectful—no matter the size of the job. ”
            </p>
          </div>

          <div className="founder">
            <img
              className="founder__logo"
              src={LogoImg}
              alt="Ibrahim and Brothers logo"
            />
            <div className="founder__meta">
              <div className="founder__name">IBRAHIM &amp; BROTHERS</div>
              <div className="founder__role">
                Wholesale &amp; Retail | Sylhet, Bangladesh
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST + LOGOS */}
      <section className="trust">
        <div className="container">
          <div className="kicker">Trusted by organizations</div>
          <h2>Across Bangladesh</h2>

          <div className="logoRow" aria-label="Customer logos">
            <span>RESTAURANTS</span>
            <span>GROCERIES</span>
            <span>CAFÉS</span>
            <span>CATERING</span>
            <span>OFFICES</span>
          </div>

          <div className="testiCard">
            <p>
              “Fast response, good prices, and reliable stock. Ordering is
              simple and communication is clear.”
            </p>
            <strong>— Local business customer</strong>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="ctaWrap">
        <div className="container">
          <div className="kicker">Wholesale accounts • Retail inquiries</div>
          <h2 className="ctaTitle">Let’s talk about your order</h2>

          <div className="ctaBox">
            <div>
              <div className="small">
                Get a clear path from request to pickup
              </div>
              <h3>Contact us</h3>

              <ul className="ctaList">
                <li>
                  <strong>Plan together:</strong> align your list, quantities,
                  and budget
                </li>
                <li>
                  <strong>Confirm availability:</strong> substitutions suggested
                  if needed
                </li>
                <li>
                  <strong>Pickup / delivery:</strong> based on order size and
                  schedule
                </li>
              </ul>

              <div className="ctaActions">
                <NavLink className="btn btn--primary" to="/contact">
                  Contact Us
                </NavLink>
              </div>
            </div>

            <div className="ctaArt" aria-hidden="true" />
          </div>
        </div>
      </section>
    </>
  );
}
