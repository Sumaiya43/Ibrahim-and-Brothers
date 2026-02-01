import Image from "next/image";
import style from "./Navbar.module.css";
import Link from "next/link";
import NavLink from "./NavLink";
import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <header className={`container ${style.header}`}>
      <div className={style.wrapper}>
        <Link href="/" className={style.logo}>
          <Image
            src="/logo.png"
            width={240}
            height={160}
            alt="Ayzal Creative decor logo"
          />
        </Link>
        
        <div className={style.menuicon}>
            <Menu/>
        </div>
        
        <nav aria-label="Main navigation">
          <NavLink />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
