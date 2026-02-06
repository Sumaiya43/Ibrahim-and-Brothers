"use client";

import { useState } from "react";
import styles from "./Booking.module.css";

export default function BookingForm() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    const payload = {
      firstName: form.firstName.value.trim(),
      lastName: form.lastName.value.trim(),
      phone: form.phone.value.trim(),
      email: form.email.value.trim(),
      addressline1: form.addressline1.value.trim(),
      addressline2: form.addressline2.value.trim(),
      city: form.city.value.trim(),
      postalcode: form.postalcode.value.trim(),
      province: form.province.value.trim(),
      eventtype: form.eventtype.value.trim(),
      guestcount: form.guestcount.value.trim(),
      package: form.package.value.trim(),
      eventDate: form.eventDate.value.trim(),
      referral: form.referral.value.trim(),
      specialnotes: form.specialnotes.value.trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(await res.text());

      form.reset();
      alert("✅ Sent! We’ll reply within 24 hours!!!!!");
    } catch (err) {
      alert("❌ Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>First Name</label>
          <input className={styles.input} name="firstName" required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Last Name</label>
          <input className={styles.input} name="lastName" required />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Phone</label>
          <input className={styles.input} name="phone" required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input className={styles.input} type="email" name="email" required />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Address Line 1</label>
          <input className={styles.input} name="addressline1" required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Address Line 2</label>

          <textarea
            className={styles.optionalinput}
            name="addressline2"
            placeholder="Optional..."
            rows={5}
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>City</label>
          <input className={styles.input} name="city" required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Postal Code</label>
          <input className={styles.input} name="postalcode" required />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Province</label>
          <input className={styles.input} name="province" required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Guest Count</label>
          <input
            className={styles.input}
            name="guestcount"
            type="number"
            required
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Event Package</label>
          <input className={styles.input} name="package" required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Event Date</label>
          <input
            className={styles.input}
            name="eventDate"
            type="date"
            required
          />
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Event Type</label>
          <input className={styles.input} name="eventtype" required />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Referral</label>
          <textarea
            className={styles.optionalinput}
            name="referral"
            placeholder="Optional..."
            rows={5}
          />
        </div>
      </div>
      <div className={styles.specialnotesrow}>
        <div className={styles.field}>
          <label className={styles.label}>Special Notes</label>

          <textarea
            className={styles.commentInput}
            name="specialnotes"
            placeholder="Optional..."
            rows={5}
          />
        </div>
      </div>

      <button className={styles.button} type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
