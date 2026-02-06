// import Image from "next/image";
// import style from "./Packages.module.css";

// const Packages = () => {
//   return (
//     <>
//       <section className="bg">
//         <div className={`container ${style.container}`}>
//           <div className={style.header}>
//             <h2 className={style.title}>Our Packages</h2>
//             <p className={style.subtitle}>
//               Choose a base package - we customize colours and theme to match
//               your event
//             </p>
//           </div>
//           <div className={style.wrapper}>
//             <div className={style.box}>
//               <h3 className={style.packagetitle}>One Arch Panle</h3>
//               <p>Maching colour theme, ballon, cathering service</p>
//               <button className={style.orderBtn}>Order This Package</button>
//             </div>
//             <div className={style.box}>
//               <h3 className={style.packagetitle}>Two Arch Panles</h3>
//               <p>Maching colour theme, ballon, cathering service</p>
//               <button className={style.orderBtn}>Order This Package</button>
//             </div>
//             <div className={style.box}>
//               <h3 className={style.packagetitle}>Three Arch Panles</h3>
//               <p>Maching colour theme, ballon, cathering service</p>
//               <button className={style.orderBtn}>Order This Package</button>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Packages;

import Image from "next/image";
import styles from "./Packages.module.css";

const PACKAGES = [
  {
    id: "basic",
    title: "Basic Setup",
    price: 199,
    image: "/basic.png",
    imageAlt: "Basic decor setup with backdrop and balloon garland",
    features: [
      "1 backdrop or curtain stand",
      "Balloon garland (standard size)",
      "Matching colour theme",
      "Customisation available",
    ],
  },
  {
    id: "standard",
    title: "Standard Setup",
    price: 349,
    image: "/standard.png",
    imageAlt: "Circle stand with balloon garland and custom name sign",
    features: [
      "Circle stand with balloon garland",
      "One backdrop or entry stand",
      "Custom name sign",
      "Upgrade options available",
    ],
  },
  {
    id: "premium",
    title: "Premium Setup",
    price: 499,
    image: "/premium.png",
    imageAlt: "Premium setup with fairy lights, custom box and balloon garland",
    features: [
      "Any balloon garland design",
      "Backdrop or curtain stand",
      "Fairy lights",
      "Custom box + custom name sign",
    ],
  },
];

export default function Packages() {
  return (
    <section className={`${styles.section}`} aria-labelledby="packages-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="packages-title" className={styles.title}>
            Our Packages
          </h2>
          <p className={styles.subtitle}>
            Choose a starting setup — we customize colours and theme to match
            your event.
          </p>
        </header>

        <div className={styles.grid}>
          {PACKAGES.map((p) => (
            <article key={p.id} className={styles.card}>
              <div className={styles.media}>
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 33vw"
                  className={styles.cardImg}
                  priority={p.id === "basic"} // only first one priority for speed
                />
              </div>

              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{p.title}</h3>

                <p className={styles.priceLine}>
                  <span className={styles.priceLabel}>Starting from</span>
                  <span className={styles.priceValue}>${p.price}</span>
                  <span className={styles.priceCurrency}>CAD</span>
                </p>

                <ul className={styles.list}>
                  {p.features.map((f) => (
                    <li key={f} className={styles.listItem}>
                      {f}
                    </li>
                  ))}
                </ul>

                <a className={styles.cta} href="/booking">
                  Customize this setup
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className={styles.note}>
          All setups are fully customizable. Based on your preferences, we can
          adjust the design, size, and additional features. Contact us for a
          personalized quote!
        </p>
      </div>
    </section>
  );
}
