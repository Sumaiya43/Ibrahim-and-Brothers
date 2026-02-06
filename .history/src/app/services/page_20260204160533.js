import Image from "next/image";
import Link from "next/link";
import styles from "./Services.module.css";

export const metadata = {
  title: "Services | Ayzal Creative Decor Vancouver",
  description:
    "Birthday, baby shower, engagement and home-based event decoration in Vancouver. Custom balloon garlands, backdrops, and small event setups.",
};

const SERVICES = [
  {
    title: "Birthday Party Decoration",
    text: "Balloon garlands, custom backdrops and small themed setups for kids and adults — perfect for home and small venues.",
    img: "/services/birthday.jpg",
    alt: "Birthday decoration setup with balloons and backdrop",
  },
  {
    title: "Baby Shower Decoration",
    text: "Soft and elegant balloon arrangements, welcome signs and cozy backdrops designed specially for baby showers.",
    img: "/services/babyshower.jpg",
    alt: "Baby shower decoration with balloon garland",
  },
  {
    title: "Engagement & Bride Setup",
    text: "Simple and classy engagement or bride corner decoration with customized colours and balloon styling.",
    img: "/services/engagement.jpg",
    alt: "Engagement decoration setup with balloons",
  },
  {
    title: "Home-Based Event Decoration",
    text: "Small home events and apartment-friendly installations that are quick, clean and beautifully styled.",
    img: "/services/homebased.jpg",
    alt: "Home-based balloon decoration setup",
  },
];

export default function ServicesPage() {
  return (
    <main className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <h1>Our Services</h1>
        <p>
          We create beautiful and cozy decorations for small and home-based
          celebrations in Vancouver.
        </p>
      </section>

      {/* SERVICES */}
      <section className={styles.list}>
        {SERVICES.map((s, i) => (
          <article
            key={s.title}
            className={`${styles.item} ${i % 2 ? styles.reverse : ""}`}
          >
            <div className={styles.imageWrap}>
              <Image
                src={s.img}
                alt={s.alt}
                fill
                sizes="(max-width: 900px) 100vw, 520px"
                className={styles.image}
                priority={i === 0}
              />
            </div>

            <div className={styles.content}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>

              <Link href="/contact" className={styles.linkBtn}>
                Reach out
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* BOTTOM CTA */}
      <section className={styles.cta}>
        <h3>Planning a small event?</h3>
        <p>
          Send us your date, location, and theme idea — we’ll reply within 24
          hours.
        </p>
        <Link href="/contact" className={styles.ctaBtn}>
          Contact Us
        </Link>
      </section>
    </main>
  );
}
