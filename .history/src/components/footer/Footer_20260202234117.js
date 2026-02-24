import Image from "next/image";
import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer} id="contact">
      {/* soft decorative layer */}
      <div className={styles.decor} />

      <div className={styles.inner}>
        {/* CTA area */}
        <div className={styles.cta}>
          <h3>Let’s make your special day beautiful ✨</h3>
          <p>
            Share your idea with us and we’ll design a setup that perfectly
            matches your style and budget.
          </p>

          <Link href="/#quote" className={styles.ctaBtn}>
            Request a custom quote
          </Link>
        </div>

        {/* main grid */}
        <div className={styles.grid}>
          <div>
            <h4 className={styles.logo}>Ayzal Creative Decor</h4>
            <p className={styles.text}>
              Vancouver based event decor studio creating elegant and fully
              customized setups for birthdays, baby showers and special moments.
            </p>
          </div>

          <div>
            <h5 className={styles.title}>Quick links</h5>
            <ul className={styles.list}>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/#packages">Services</Link>
              </li>
              <li>
                <Link href="/#gallery">About</Link>
              </li>
              <li>
                <Link href="/#contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className={styles.title}>Contact</h5>
            <p>📍 Vancouver, BC</p>
            <p>📧 info@ayzaldecor.com</p>
            <p>📞 +1 (647) 641-3438</p>
          </div>
        </div>

        <div className={styles.bottom}>
          © {new Date().getFullYear()} Ayzal Creative Decor. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
