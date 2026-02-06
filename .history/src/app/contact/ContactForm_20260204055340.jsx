"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

export default function ContactForm() {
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
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(await res.text());

      form.reset();
      alert("✅ Sent! We’ll reply within 24 hours.");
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

      <div className={styles.commentrow}>
        <div className={styles.field}>
          <label className={styles.label}>Comments</label>
          <input className={styles.commentInput} name="Comments" optional />
          <textarea
            className={styles.commentInput}
            name="comments"
            placeholder="Write your message here..."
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
