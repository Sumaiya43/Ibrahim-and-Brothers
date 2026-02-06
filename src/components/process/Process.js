import styles from "./Process.module.css";
import {
  SlidersHorizontal,
  MessageCircle,
  ClipboardCheck,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    n: "1",
    title: "Choose your style",
    desc: "Pick colors, theme, and what you want (backdrop, garland, lights, sign).",
    Icon: SlidersHorizontal,
  },
  {
    n: "2",
    title: "Send details",
    desc: "Share date, time, location, space photo, and any inspiration picture.",
    Icon: MessageCircle,
  },
  {
    n: "3",
    title: "We plan and confirm",
    desc: "We suggest the best setup based on your budget, then finalize everything.",
    Icon: ClipboardCheck,
  },
  {
    n: "4",
    title: "Setup and take down",
    desc: "We arrive, set up beautifully, and take everything down after the event.",
    Icon: Sparkles,
  },
];

export default function Process() {
  return (
    <section className={`${styles.section}`} aria-labelledby="how-it-works">
      <div className={styles.outer}>
        <div className={styles.inner}>
          <header className={styles.header}>
            <h2 id="how-it-works" className={styles.title}>
              How it works
            </h2>
            <p className={styles.subtitle}>
              Simple process — fully customized to your event.
            </p>
          </header>

          <div className={styles.grid}>
            {steps.map(({ n, title, desc, Icon }) => (
              <article key={n} className={styles.card}>
                {/* Number badge */}
                <div className={styles.badgeWrap} aria-hidden="true">
                  <div className={styles.badge}>{n}</div>
                </div>

                <div className={styles.iconWrap} aria-hidden="true">
                  <Icon className={styles.icon} />
                </div>

                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
