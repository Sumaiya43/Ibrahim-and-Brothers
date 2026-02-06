import styles from "./Booking.module.css";
import BookingForm from "./BookingForm.jsx";
import ContactForm from "./BookingForm.jsx";

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>Are you ready to book?</h1>
          <p className={styles.heroSubtitle}>
            Please fill the form. We will respond within 24 hours.
          </p>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.grid}>
          <div className={styles.card}>
            <h2 className={styles.cardTitle}>Please Fill the Form</h2>
            <BookingForm />
          </div>

          <aside className={styles.info}>
            <h2 className={styles.infoTitle}>Booking Information</h2>

            <div className={styles.infoBlock}>
              <h3 className={styles.infoHeading}>Service Areas</h3>
              <p className={styles.infoText}>
                We proudly serve all over Vancouver and nearby areas, including
                Surrey, Langley, Coquitlam, Burnaby, Richmond, North Vancouver,
                West Vancouver, Delta, Pitt Meadows, Maple Ridge, New
                Westminster, and more.
              </p>
            </div>

            <div className={styles.infoBlock}>
              <h3 className={styles.infoHeading}>Booking Lead Time</h3>
              <p className={styles.infoText}>
                To ensure availability and allow time for planning, please
                provide at least <strong>2–3 weeks’ notice</strong> for all
                custom balloon installations.
              </p>
            </div>

            <div className={styles.infoBlock}>
              <h3 className={styles.infoHeading}>Last-Minute Bookings</h3>
              <p className={styles.infoText}>
                If your event is coming up sooner, reach out to us. Rush orders
                may be available depending on our schedule.
              </p>
            </div>

            <div className={styles.infoBlock}>
              <h3 className={styles.infoHeading}>Setup Time</h3>
              <p className={styles.infoText}>
                Please allow <strong>1.5–2 hours</strong> for setup, depending
                on complexity and venue requirements.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
