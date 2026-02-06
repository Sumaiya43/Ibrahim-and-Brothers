// "use client"

// import Link from "next/link"
// import style from "./Navbar.module.css"
// import { usePathname } from "next/navigation"

// const SideMenu = () => {
//     const pathname = usePathname();
//   return (
//     <ul className={style.sideMenu}>
//         <li>
//             <Link href="/" className={`${style.item} ${pathname === "/" ? style.active : ""}`}
//             aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
//         </li>
//         <li>
//             <Link href="/services" className={`${style.item} ${pathname === "/services" ? style.active : ""}`}
//             aria-current={pathname === "/" ? "page" : undefined}>Services</Link>
//         </li>
//         <li>
//             <Link href="/about" className={`${style.item} ${pathname === "/about" ? style.active : ""}`}
//             aria-current={pathname === "/" ? "page" : undefined}>About Us</Link>
//         </li>
//         <li>
//             <Link href="/booking" className={`${style.item} ${pathname === "/booking" ? style.active : ""}`}
//             aria-current={pathname === "/" ? "page" : undefined}>Booking Form</Link>
//         </li>
//         <li>
//             <Link href="/contact" className={`${style.item} ${pathname === "/contact" ? style.active : ""}`}
//             aria-current={pathname === "/" ? "page" : undefined}>Contact Us</Link>
//         </li>
//     </ul>
    
//   )
// }

// export default SideMenu
"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import style from "./Navbar.module.css";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About Us" },
  { href: "/booking", label: "Booking Form" },
  { href: "/contact", label: "Contact Us" },
];

export default function SideMenu({ open, onClose }) {
  const pathname = usePathname();

  // close on route change
  useEffect(() => {
    onClose?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // ESC close
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  // stop background scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`${style.overlay} ${open ? style.overlayShow : ""}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <aside
        className={`${style.drawer} ${open ? style.drawerOpen : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
      >
        <div className={style.drawerTop}>
          {/* <p className={style.drawerTitle}>Menu</p> */}
          <Image
            src="/logo.png"
            width={120}
            height={120}
            alt="Ayzal Creative decor logo"
          />

          <button
            type="button"
            className={style.drawerCloseBtn}
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <ul className={style.drawerList}>
          {links.map((l) => {
            const isActive = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`${style.drawerItem} ${
                    isActive ? style.active : ""
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={onClose}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
    </>
  );
}