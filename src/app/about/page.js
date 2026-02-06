import Image from "next/image";
import Link from "next/link";
import styles from "./About.module.css";

export const metadata = {
  title: "About Us | Ayzal Creative Decor Vancouver",
  description:
    "Ayzal Creative Decor is a Vancouver-based family business creating cozy, beautiful balloon and backdrop decorations for birthdays, baby showers, engagements, and home-based events.",
};

export default function AboutPage() {
  return (
    <main className={styles.wrapper}>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <h1 className={styles.title}>About Us</h1>
            <p className={styles.subtitle}>
              A Vancouver-based family business bringing small celebrations to
              life.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.layout}>
            {/* Image */}
            <div className={styles.imageWrap}>
              <Image
                src="/premium.png"
                alt="Ayzal Creative Decor balloon and backdrop setup"
                fill
                sizes="(max-width: 900px) 100vw, 520px"
                className={styles.image}
                priority
              />
            </div>

            {/* Text */}
            <div className={styles.textBox}>
              <p className={styles.leadLine}>
                <span className={styles.leadTitle}>Hey there!</span>
                We’re a Vancouver-based family business that loves decorating
                birthdays, baby showers, engagement setups, and cozy home-based
                events. We keep things simple, clean, and beautiful — the kind
                of setup you’ll feel proud to take photos with.
              </p>

              <p>
                We started this as a hobby while working full-time, and it
                quickly turned into something we truly enjoy. Little by little,
                friends and neighbours began asking for setups, and we found
                real joy in helping people celebrate meaningful moments.
              </p>

              <p>
                Today, we’re grateful to have many happy clients who trust our
                style and attention to detail. If you have a small event coming
                up, we’d love to hear your idea and create a decoration that
                fits your space, theme, and budget.
              </p>

              <div className={styles.ctaRow}>
                <Link href="/services" className={styles.secondaryBtn}>
                  View services
                </Link>
                <Link href="/contact" className={styles.primaryBtn}>
                  Reach out
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
