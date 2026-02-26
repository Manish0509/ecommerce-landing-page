import Image from "next/image";
import React from "react";

const BestSellerSection = () => {
  const productList = [
    {
      name: "Graphic Design",
      image: "/asset/1.png",
      department: "English Department",
      actualPrice: "$16.48",
      discountedPrice: "$6.48",
    },
    {
      name: "Graphic Design",
      image: "/asset/2.png",
      department: "English Department",
      actualPrice: "$16.48",
      discountedPrice: "$6.48",
    },
    {
      name: "Graphic Design",
      image: "/asset/3.png",
      department: "English Department",
      actualPrice: "$16.48",
      discountedPrice: "$6.48",
    },
    {
      name: "Graphic Design",
      image: "/asset/4.png",
      department: "English Department",
      actualPrice: "$16.48",
      discountedPrice: "$6.48",
    },
    {
      name: "Graphic Design",
      image: "/asset/5.png",
      department: "English Department",
      actualPrice: "$16.48",
      discountedPrice: "$6.48",
    },
    {
      name: "Graphic Design",
      image: "/asset/6.png",
      department: "English Department",
      actualPrice: "$16.48",
      discountedPrice: "$6.48",
    },
    {
      name: "Graphic Design",
      image: "/asset/7.png",
      department: "English Department",
      actualPrice: "$16.48",
      discountedPrice: "$6.48",
    },
    {
      name: "Graphic Design",
      image: "/asset/8.png",
      department: "English Department",
      actualPrice: "$16.48",
      discountedPrice: "$6.48",
    },
  ];

  return (
    <div>
      <div className="container max-w-[1080] px-[15px] mx-auto md:py-20 py-10">
        <div className="flex flex-col items-center justify-center gap-2.5 md:mb-20 mb-12">
          <p className="text-xl text-[#737373]">Featured Products</p>
          <h2 className="text-2xl leading-8 text-theme font-bold">
            BESTSELLER PRODUCTS
          </h2>
          <p className="text-sm text-[#737373]">
            Problems trying to resolve the conflict between{" "}
          </p>
        </div>
        <div className="grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-x-7.5 md:gap-y-20 gap-y-12">
          {productList.map((product, index) => (
            <div key={index + 1}>
              <Image
                src={product.image}
                alt={`product-${index}`}
                width={239}
                height={427}
                className="mx-auto"
              />
              <div className="flex flex-col items-center justify-center pt-[25px] pb-[35px] gap-2.5">
                <p className="text-base text-theme font-bold">{product.name}</p>
                <p className="text-[#737373] text-sm font-bold">
                  {product.department}
                </p>
                <div className="font-bold text-base">
                  <span className="text-[#BDBDBD] mr-[5px]">
                    {product.actualPrice}
                  </span>
                  <span className="text-[#23856D]">
                    {product.discountedPrice}
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <span className="rounded-full w-4 h-4 bg-[#23A6F0]" />
                  <span className="rounded-full w-4 h-4 bg-[#23856D]" />
                  <span className="rounded-full w-4 h-4 bg-[#E77C40]" />
                  <span className="rounded-full w-4 h-4 bg-[#252B42]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BestSellerSection;
