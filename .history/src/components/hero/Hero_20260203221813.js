import Image from "next/image";
import style from "./Hero.module.css";

const Hero = () => {
  return (
    <header className={` ${style.hero}`}>
      {/* <div className={style.media}>
        <Image
          src="/mycover.png"
          fill
          priority
          alt="Green ballon backdrop with moon and star lights"
          className={style.heroImg}
        />
      </div> */}

      <div className={style.content}>
        <h1>Beautiful Event Decorations for Your Special Moments</h1>
        <p>
          We decorate birthdays, baby showers and small events with custom
          backdrops, balloons and lights in Vancouver.
        </p>

        <div className={style.cta}>
          <a className={style.primaryBtn} href="/booking">
            Book Your Date
          </a>
          <a className={style.secondaryBtn} href="#packages">
            View Packagesx
          </a>
        </div>
      </div>
    </header>
  );
};

export default Hero;
