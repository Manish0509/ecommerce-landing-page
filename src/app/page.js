import Image from "next/image";
import HeroSection from "./components/HeroSection";
import BestSellerSection from "./components/BestSellerSection";
import EditorsPickSection from "./components/EditorsPickSection";
import FeaturedPostSection from "./components/FeaturedPostSection";

export default function Home() {
  return (
    <div className="w-full overflow-y-hidden font-montserrat">
      <HeroSection />
      <EditorsPickSection />
      <BestSellerSection />
      <FeaturedPostSection />
    </div>
  );
}
