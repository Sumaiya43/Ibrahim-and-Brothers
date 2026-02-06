import AboutUs from "@/components/about/AboutUs";
import Gallery from "@/components/gallery/Gallery";
import Hero from "@/components/hero/Hero";
import Packages from "@/components/packages/Packages";
import Process from "@/components/process/Process";
import Quote from "@/components/quote/Quote";

const Page = () => {
  return (
    <main>
      <Hero />
      <div className="bg">
        <Packages />
        <Process />
        <AboutUs />
        <Quote />
        <Gallery />
      </div>
    </main>
  );
};

export default Page;
