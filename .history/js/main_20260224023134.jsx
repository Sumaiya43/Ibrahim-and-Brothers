const { createRoot } = ReactDOM;

function App() {
  const productGroups = [
    {
      title: "Daily Groceries",
      text: "Rice, lentils, oil, spices, and packaged essentials for homes and shops.",
    },
    {
      title: "Household Products",
      text: "Cleaning supplies, tissue, soap, and everyday household items.",
    },
    {
      title: "Wholesale Orders",
      text: "Bulk supply for local stores, restaurants, and small businesses in Sylhet.",
    },
  ];

  return (
    <div className="site">
      <div className="topbar">
        <div className="container">
          Sylhet, Bangladesh | Wholesale and Retail
        </div>
      </div>

      <header className="header">
        <div className="container">
          <div className="brand">
            <h1>Ibrahim & Brothers</h1>
            <p>Trusted local wholesale and retail shop</p>
          </div>
          <nav className="nav" aria-label="Main">
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section className="hero" id="about">
          <h2>Serving families and businesses in Sylhet</h2>
          <p>
            Ibrahim & Brothers supplies quality products at fair prices. We
            support both walk-in retail customers and wholesale buyers with
            reliable service.
          </p>
        </section>

        <section className="section" id="products">
          <h3>What We Offer</h3>
          <div className="cards">
            {productGroups.map((item) => (
              <article className="card" key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <h3>Contact</h3>
          <div className="contact">
            <p>
              <strong>Address:</strong> Sylhet, Bangladesh
            </p>
            <p>
              <strong>Phone:</strong> +880 1XXXXXXXXX
            </p>
            <p>
              <strong>Email:</strong> info@ibrahimandbrothers.com
            </p>
            <p>
              <strong>Hours:</strong> Saturday to Thursday, 9:00 AM - 8:00 PM
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} Ibrahim & Brothers. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
