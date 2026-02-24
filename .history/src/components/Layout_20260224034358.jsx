import { NavLink, Outlet } from "react-router-dom";
import LogoImg from "../assets/ib-logo.png";
import "../styles/components/layout.css";

export default function Layout() {
  return (
    <div className="page">
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__item">
            <span className="dot" aria-hidden="true" />
            Mohajonpotti, Bondor Bazar, Sylhet, Sylhet Sadar-3100, Bangladesh •
            Sat–Thursday 9am–10pm
          </div>
          <div className="topbar__item">
            <a href="mailto:sales@ibrahim-brothers.com">
              sales@ibrahim-brothers.com
            </a>
            <span className="sep" aria-hidden="true">
              •
            </span>
            <a href="tel:+10000000000">+1 (000) 000-0000</a>
          </div>
        </div>
      </div>

      <header className="header">
        <div className="container header__inner">
          <NavLink
            className="brand"
            to="/"
            aria-label="Ibrahim & Brothers Home"
          >
            <img
              className="brand__logo"
              src={LogoImg}
              alt="Ibrahim & Brothers logo"
            />
            <div className="brand__text">
              <div className="brand__name">Ibrahim & Brothers</div>
              <div className="brand__sub">Wholesale + Retail</div>
            </div>
          </NavLink>

          <nav className="nav" aria-label="Primary">
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/wholesale">Wholesale</NavLink>
            <NavLink to="/retail">Retail</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="header__actions">
            <NavLink className="btn btn--ghost btn--sm" to="/products">
              Browse
            </NavLink>
            <NavLink className="btn btn--primary btn--sm" to="/contact">
              Request a Quote
            </NavLink>
          </div>
        </div>

        <div className="mobileNav">
          <div
            className="container mobileNav__inner"
            aria-label="Mobile navigation"
          >
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/wholesale">Wholesale</NavLink>
            <NavLink to="/retail">Retail</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div>
            <div className="footer__brand">
              <img src="/logo.png" alt="Ibrahim & Brothers logo" />
              <div>
                <div className="footer__heading">IBRAHIM &amp; BROTHERS</div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.72)",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    fontSize: 12,
                  }}
                ></div>
              </div>
            </div>

            <p style={{ marginTop: 14, color: "rgba(255,255,255,0.78)" }}>
              Reliable supply, clear communication, and fair pricing for
              businesses and retail customers.
            </p>
          </div>

          <div>
            <div className="footer__heading">Contact</div>
            <div style={{ display: "grid", gap: 8 }}>
              <div>Phone: +88 (017) 12873539</div>
              <div>Email: info@ibrahimandbrothers.com</div>
              <div>
                <a href="/contact">Let’s Talk: Fill out the form</a>
              </div>
            </div>
          </div>

          <div>
            <div className="footer__heading">Social</div>
            <div style={{ display: "grid", gap: 8 }}>
              <a href="#" onClick={(e) => e.preventDefault()}>
                Facebook
              </a>
              <a href="#" onClick={(e) => e.preventDefault()}>
                Instagram
              </a>
              <a href="#" onClick={(e) => e.preventDefault()}>
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div
          className="container"
          style={{
            padding: "18px 0 26px",
            color: "rgba(255,255,255,0.55)",
            fontSize: 12,
          }}
        >
          © {new Date().getFullYear()} Ibrahim &amp; Brothers. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}
