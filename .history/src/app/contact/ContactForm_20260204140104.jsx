// "use client";

// import { useState } from "react";
// import styles from "./Contact.module.css";

// export default function ContactForm() {
//   const [loading, setLoading] = useState(false);

//   async function onSubmit(e) {
//     e.preventDefault();
//     setLoading(true);

//     const form = e.currentTarget;

//     const payload = {
//       firstName: form.firstName.value.trim(),
//       lastName: form.lastName.value.trim(),
//       phone: form.phone.value.trim(),
//       email: form.email.value.trim(),
//       comments: form.comments.value.trim(),
//     };

//     try {
//       const res = await fetch("/api/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) throw new Error(await res.text());

//       form.reset();
//       alert("✅ Sent! We’ll reply within 24 hours.");
//     } catch (err) {
//       alert("❌ Failed to send. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <form className={styles.form} onSubmit={onSubmit}>
//       <div className={styles.row}>
//         <div className={styles.field}>
//           <label className={styles.label}>First Name</label>
//           <input className={styles.input} name="firstName" required />
//         </div>

//         <div className={styles.field}>
//           <label className={styles.label}>Last Name</label>
//           <input className={styles.input} name="lastName" required />
//         </div>
//       </div>

//       <div className={styles.row}>
//         <div className={styles.field}>
//           <label className={styles.label}>Phone</label>
//           <input className={styles.input} name="phone" required />
//         </div>

//         <div className={styles.field}>
//           <label className={styles.label}>Email</label>
//           <input className={styles.input} type="email" name="email" required />
//         </div>
//       </div>

//       <div className={styles.commentrow}>
//         <div className={styles.field}>
//           <label className={styles.label}>Comments</label>

//           <textarea
//             className={styles.commentInput}
//             name="comments"
//             placeholder="Optional..."
//             rows={5}
//           />
//         </div>
//       </div>

//       <button className={styles.button} type="submit" disabled={loading}>
//         {loading ? "Sending..." : "Send"}
//       </button>
//     </form>
//   );
// }
"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import styles from "./Contact.module.css";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    const firstName = form.firstName.value.trim();
    const lastName = form.lastName.value.trim();
    const phone = form.phone.value.trim();
    const email = form.email.value.trim();
    const comments = form.comments.value.trim();

    try {
      const fd = new FormData();

      // 🔴 Replace these entry IDs with your own Google Form entry IDs
      fd.append("entry.2020003144", firstName);
      fd.append("entry.1411123890", lastName);
      fd.append("entry.1973998533", phone);
      fd.append("entry.554753826", email);
      fd.append("entry.1664140400", comments);

      // 🔴 Replace with your Google Form formResponse URL
      await fetch(
        "https://docs.google.com/forms/d/e/1FAIpQLSdyBtSl1WbXIYW0zIEKvmdtwCpPhmBRN7YW79_DpY4yHVXwFA/formResponse",
        {
          method: "POST",
          body: fd,
          mode: "no-cors",
        },
      );

      form.reset();
      toast.success("✅ Sent! I will reply within 24 hours.");
    } catch (error) {
      toast.error("❌ Failed to send. Please try again.");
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
          <textarea
            className={styles.commentInput}
            name="comments"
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


https://docs.google.com/forms/d/e/1FAIpQLSdyBtSl1WbXIYW0zIEKvmdtwCpPhmBRN7YW79_DpY4yHVXwFA/viewform?usp=pp_url&
entry.2020003144
=test&
entry.1411123890
=test
&entry.1973998533
=111&
entry.554753826
=test@test.com&
entry.1664140400
=hello