import styles from "./Quote.module.css";

export default function Quote() {
  return (
    <section className={styles.section} aria-label="Request a custom quote">
      <div className={styles.container}>
        <div className={styles.wrap}>
          {/* LEFT:*/}
          <div className={styles.content}>
            <h2 className={styles.title}>Fully Customized Decor</h2>
            <p className={styles.desc}>
              Send us your inspiration photo. We match the theme, colours, and
              style for your special event in Vancouver.
            </p>

            <div className={styles.ctaRow}>
              <a className={styles.btn} href="/booking">
                Request Custom Quote
              </a>
              <p className={styles.note}>
                Packages are flexible — final pricing depends on your choices.
              </p>
            </div>
          </div>

          {/* RIGHT:*/}
          <div className={styles.imageCard}>
            <img
              src="/premium.png"
              alt="Custom balloon decor setup in Vancouver"
              className={styles.image}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
