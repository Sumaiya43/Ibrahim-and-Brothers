import Link from "next/link";
import styles from "./Services.module.css";

export const metadata = {
  title:
    "Our Services | Ayzal Creative Decor – Small Event Decoration in Vancouver",
  description:
    "Ayzal Creative Decor provides birthday, baby shower, engagement and home-based decoration services in Vancouver. Custom balloon backdrops and small event setups.",
};

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <h1>Our Services</h1>
        <p>
          We create beautiful and cozy decorations for small and home-based
          celebrations in Vancouver.
        </p>
      </section>

      {/* Services */}
      <section className={styles.services}>
        <article className={styles.card}>
          <h2>Birthday Party Decoration</h2>
          <p>
            Balloon garlands, custom backdrops and simple themed setups for kids
            and adults — perfect for home and small venues.
          </p>
        </article>

        <article className={styles.card}>
          <h2>Baby Shower Decoration</h2>
          <p>
            Soft and elegant balloon arrangements, welcome signs and cozy
            backdrops designed specially for baby showers.
          </p>
        </article>

        <article className={styles.card}>
          <h2>Engagement & Bride Setup</h2>
          <p>
            Simple and classy engagement or bride corner decoration with
            customized colours and balloon styling.
          </p>
        </article>

        <article className={styles.card}>
          <h2>Home-Based Event Decoration</h2>
          <p>
            We specialize in small home events and apartment-friendly
            installations that are quick, clean and beautifully styled.
          </p>
        </article>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <h3>Planning a small event?</h3>
        <p>
          Contact us today and we will help you design a setup that fits your
          space and budget.
        </p>

        <Link href="/contact" className={styles.button}>
          Reach out
        </Link>
      </section>
    </main>
  );
}
