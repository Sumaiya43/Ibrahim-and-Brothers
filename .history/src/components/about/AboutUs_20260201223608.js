import Image from "next/image";
import styles from "./AboutUs.module.css";
import { MapPin, Sparkles, HeartHandshake } from "lucide-react";

export default function AboutUs() {
  return (
    <section
      className={`container ${styles.section}`}
      aria-labelledby="about-title"
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="about-title" className={styles.title}>
            About us
          </h2>
          <p className={styles.lead}>
            We are Vancouver-based & love helping people make their special day
            even more special.
          </p>
        </header>

        <div className={styles.card}>
          {/* Left image */}
          <div className={styles.left}>
            <Image
              src="/about.png"
              alt="Vancouver decoration setup with balloons and fairy lights"
              width={960}
              height={720}
              className={styles.mainImg}
              priority={false}
            />
          </div>

          {/* Right content */}
          <div className={styles.right}>
            <h3 className={styles.headline}>
              Turning ordinary events into unforgettable ones!
            </h3>

            <p className={styles.text}>
              We’re a passionate local team dedicated to creating beautiful,
              personalized setups for any occasion—decorating, setting up, and
              taking everything down, so you can relax and enjoy.
            </p>

            <ul className={styles.points}>
              <li>
                <MapPin size={18} aria-hidden="true" />
                <span>Serving Vancouver & nearby areas</span>
              </li>
              <li>
                <Sparkles size={18} aria-hidden="true" />
                <span>Custom themes & colour matching</span>
              </li>
              <li>
                <HeartHandshake size={18} aria-hidden="true" />
                <span>Setup + takedown included</span>
              </li>
            </ul>

            <div className={styles.thumbRow} aria-label="Decoration examples">
              <Image
                src="/standard.png"
                alt="Decoration example"
                width={220}
                height={220}
                className={styles.thumb}
              />
              <Image
                src="/premium.png"
                alt="Decoration example"
                width={220}
                height={220}
                className={styles.thumb}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
