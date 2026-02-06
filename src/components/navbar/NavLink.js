"use client"

import Link from "next/link"
import style from "./Navbar.module.css"
import { usePathname } from "next/navigation"

const NavLink = () => {
    const pathname = usePathname();
  return (
    <ul className={style.items}>
        <li>
            <Link href="/" className={`${style.item} ${pathname === "/" ? style.active : ""}`}
            aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
        </li>
        <li>
            <Link href="/services" className={`${style.item} ${pathname === "/services" ? style.active : ""}`}
            aria-current={pathname === "/" ? "page" : undefined}>Services</Link>
        </li>
        <li>
            <Link href="/about" className={`${style.item} ${pathname === "/about" ? style.active : ""}`}
            aria-current={pathname === "/" ? "page" : undefined}>About Us</Link>
        </li>
        <li>
            <Link href="/booking" className={`${style.item} ${pathname === "/booking" ? style.active : ""}`}
            aria-current={pathname === "/" ? "page" : undefined}>Booking Form</Link>
        </li>
        <li>
            <Link href="/contact" className={`${style.item} ${pathname === "/contact" ? style.active : ""}`}
            aria-current={pathname === "/" ? "page" : undefined}>Contact Us</Link>
        </li>
    </ul>
    
  )
}

export default NavLink