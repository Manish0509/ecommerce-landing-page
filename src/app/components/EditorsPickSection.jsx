import Image from "next/image";
import React from "react";

const EditorsPickSection = () => {
  const editorPickList = [
    {
      name: "Men",
      image: "/asset/editor-1.png",
    },
    {
      name: "Women",
      image: "/asset/editor-2.png",
    },
    {
      name: "ACCESSORIES",
      image: "/asset/editor-3.png",
    },
    {
      name: "KIDS",
      image: "/asset/editor-4.png",
    },
  ];

  return (
    <div>
      <div className="container max-w-[1080] px-[15px] mx-auto md:py-20 py-10">
        <div className="flex flex-col items-center justify-center gap-2.5 md:mb-20 mb-12">
          <h2 className="text-2xl leading-8 text-theme font-bold">
            EDITOR’S PICK
          </h2>
          <p className="text-sm text-[#737373]">
            Problems trying to resolve the conflict between{" "}
          </p>
        </div>
        <div className="grid md:grid-cols-2 grid-cols-1 gap-7.5">
          <div className="relative">
            <Image
              src={editorPickList?.[0]?.image}
              alt="editorPick-1"
              width={510}
              height={500}
              className="mx-auto"
            />
            <div className="absolute bottom-[26px] left-[31px] uppercase text-base text-theme font-bold w-[170px] h-[48px] bg-white text-center py-3">
              {editorPickList?.[0]?.name}
            </div>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-7.5">
            <div className="relative">
              <Image
                src={editorPickList?.[1]?.image}
                alt="editorPick-2"
                width={240}
                height={500}
                className="md:m-0 mx-auto w-full"
              />
              <div className="absolute bottom-[26px] left-[21px] uppercase text-base text-theme font-bold w-[136px] h-[48px] bg-white text-center py-3">
                {editorPickList?.[1]?.name}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-y-4">
              <div className="relative">
                <Image
                  src={editorPickList?.[2]?.image}
                  alt="editorPick-2"
                  width={240}
                  height={242}
                  className="md:m-0 mx-auto w-full"
                />
                <div className="absolute bottom-[23px] left-[14px] uppercase text-base text-theme font-bold w-[170px] h-[48px] bg-white text-center py-3">
                  {editorPickList?.[2]?.name}
                </div>
              </div>
              <div className="relative">
                <Image
                  src={editorPickList?.[3]?.image}
                  alt="editorPick-2"
                  width={240}
                  height={242}
                  className="md:m-0 mx-auto w-full"
                />
                <div className="absolute bottom-[18px] left-[18px] uppercase text-base text-theme font-bold w-[120px] h-[48px] bg-white text-center py-3">
                  {editorPickList?.[3]?.name}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditorsPickSection;
