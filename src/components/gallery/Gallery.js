import styles from "./Gallery.module.css";

const images = ["/g1.png", "/g2.png", "/g3.png", "/g4.png"];

export default function Gallery() {
  return (
    <section className={styles.section} aria-labelledby="gallery-title">
      <div className={styles.container}>
        <h2 id="gallery-title" className={styles.title}>
          Photo Gallery
        </h2>
        <p className={styles.subtitle}>
          Explore our recent work and get inspired by our elegant decor setups.
        </p>

        <div className={styles.grid}>
          {images.map((src, i) => (
            <figure
              key={src}
              className={`${styles.item} ${
                i % 2 === 0 ? styles.up : styles.down
              }`}
            >
              <img
                src={src}
                alt="Balloon decor setup by Ayzal Creative Decor in Vancouver"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
