import Link from "next/link";
import styles from "./Services.module.css";

export const metadata = {
  title: "Services | Ayzal Creative Decor Vancouver",
  description:
    "Birthday, baby shower, engagement and home-based event decoration in Vancouver. Cozy balloon garlands and custom backdrops for small celebrations.",
};

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>Our Services</h1>
          <p className={styles.heroSubtitle}>
            Small, cozy and beautiful setups for birthdays, baby showers,
            engagement and home-based celebrations.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className={styles.content}>
        <div className={styles.grid}>
          {/* Left big box */}
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>What we offer</h2>
            <p className={styles.cardText}>
              We don’t do big weddings or large events. We focus on small and
              home-based setups that look premium, clean and picture-perfect.
            </p>

            <div className={styles.servicesList}>
              <div className={`${styles.serviceItem} ${styles.birthday}`}>
                <div className={styles.serviceOverlay} />
                <div className={styles.serviceText}>
                  <h3>Birthday Party Decoration</h3>
                  <p>
                    Balloon garlands, custom backdrops and themed setups for
                    kids and adults.
                  </p>
                  <Link href="/contact" className={styles.linkBtn}>
                    Reach out
                  </Link>
                </div>
              </div>

              <div className={`${styles.serviceItem} ${styles.baby}`}>
                <div className={styles.serviceOverlay} />
                <div className={styles.serviceText}>
                  <h3>Baby Shower Decoration</h3>
                  <p>
                    Soft and elegant balloon styling and cozy backdrops for your
                    baby shower.
                  </p>
                  <Link href="/contact" className={styles.linkBtn}>
                    Reach out
                  </Link>
                </div>
              </div>

              <div className={`${styles.serviceItem} ${styles.engagement}`}>
                <div className={styles.serviceOverlay} />
                <div className={styles.serviceText}>
                  <h3>Engagement & Bride Setup</h3>
                  <p>
                    Simple and classy engagement/ bride corner decoration with
                    custom colours.
                  </p>
                  <Link href="/contact" className={styles.linkBtn}>
                    Reach out
                  </Link>
                </div>
              </div>

              <div className={`${styles.serviceItem} ${styles.home}`}>
                <div className={styles.serviceOverlay} />
                <div className={styles.serviceText}>
                  <h3>Home-Based Event Decoration</h3>
                  <p>
                    Apartment-friendly, clean setups that fit your space and
                    budget.
                  </p>
                  <Link href="/contact" className={styles.linkBtn}>
                    Reach out
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right info box */}
          <aside className={styles.info}>
            <h3 className={styles.infoTitle}>Quick info</h3>

            <div className={styles.infoBlock}>
              <p className={styles.infoHeading}>Service area</p>
              <p className={styles.infoText}>
                Vancouver • Burnaby • Nearby areas
              </p>
            </div>

            <div className={styles.infoBlock}>
              <p className={styles.infoHeading}>Best for</p>
              <p className={styles.infoText}>
                Birthdays, baby showers, engagement and home events.
              </p>
            </div>

            <div className={styles.infoBlock}>
              <p className={styles.infoHeading}>Response time</p>
              <p className={styles.infoText}>We reply within 24 hours.</p>
            </div>

            <Link href="/contact" className={styles.ctaBtn}>
              Contact us
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
