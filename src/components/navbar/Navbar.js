// import Image from "next/image";
// import style from "./Navbar.module.css";
// import Link from "next/link";
// import NavLink from "./NavLink";
// import { Menu } from "lucide-react";
// import SideMenu from "./SideMenu";

// const Navbar = () => {
//   return (
//     <header className={`container ${style.header}`}>
//       <div className={style.wrapper}>
//         <Link href="/" className={style.logo}>
//           <Image
//             src="/logo.png"
//             width={240}
//             height={160}
//             alt="Ayzal Creative decor logo"
//           />
//         </Link>

//         <div className={style.menuicon}>
//             <Menu className={style.menuiconstyle}/>
//         </div>

//         <nav aria-label="Main navigation">
//           <NavLink />
//           <SideMenu />
//         </nav>
//       </div>
//     </header>
//   );
// };

// export default Navbar;

"use client";

import Image from "next/image";
import style from "./Navbar.module.css";
import Link from "next/link";
import NavLink from "./NavLink";
import { Menu } from "lucide-react";
import SideMenu from "./SideMenu";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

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

        {/* Mobile icon */}
        <div
          type="button"
          className={style.menuicon}
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className={style.menuiconstyle} />
        </div>

        {/* Desktop nav */}
        <nav className={style.desktopNav} aria-label="Main navigation">
          <NavLink />
        </nav>

        <SideMenu open={open} onClose={() => setOpen(false)} />
      </div>
    </header>
  );
};

export default Navbar;
