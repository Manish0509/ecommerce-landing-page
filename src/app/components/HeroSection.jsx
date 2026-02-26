import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

const HeroSection = () => {
  return (
    <div className="">
      <Carousel className="w-full">
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index}>
              <Image
                src="/asset/shop-hero-1-product-slide-1.png"
                className="w-full h-full object-fill"
                width={1440}
                height={716}
              />
              <div className="absolute left-[20%] top-[30%] text-white">
                <p className="text-base font-bold leading-6 mb-[35px]">
                  SUMMER 2020
                </p>
                <h2 className="text-[58px] font-bold mb-[35px]">
                  NEW COLLECTION
                </h2>
                <p className="text-xl font-normal leading-7.5 mb-[35px]">
                  We know how large objects will act,
                  <br /> but things on a small scale.
                </p>
                <button className="text-2xl font-bold px-10 py-[15px] bg-[#2DC071] cursor-pointer">
                  SHOP NOW
                </button>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4" />
        <CarouselNext className="right-4" />
      </Carousel>
    </div>
  );
};

export default HeroSection;
