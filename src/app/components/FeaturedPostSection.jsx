import {
  AlarmClock,
  ChartArea,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const FeaturedPostSection = () => {
  const featuredPost = [
    {
      name: "Loudest à la Madison #1",
      image: "/asset/unsplash_1.png",
      tag: "New",
      desc: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
      date: "22 April 2021",
      noOfComment: "10",
      link: "#",
    },
    {
      name: "Loudest à la Madison #1",
      image: "/asset/unsplash_2.png",
      tag: "New",
      desc: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
      date: "22 April 2021",
      noOfComment: "10",
      link: "#",
    },
    {
      name: "Loudest à la Madison #1",
      image: "/asset/unsplash_3.png",
      tag: "New",
      desc: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
      date: "22 April 2021",
      noOfComment: "10",
      link: "#",
    },
  ];

  return (
    <div>
      <div className="container max-w-[1080] px-[15px] mx-auto md:py-20 py-10">
        <div className="flex flex-col items-center justify-center gap-2.5 md:mb-20 mb-12">
          <p className="text-sm text-[#23A6F0] font-bold">Practice Advice</p>
          <h2 className="text-[40px] leading-12.5 text-theme font-bold">
            Featured Post
          </h2>
          <p className="text-sm text-[#737373] text-center">
            Problems trying to resolve the conflict between
            <br className="md:block hidden" /> the two major realms of Classical
            physics: Newtonian mechanics
          </p>
        </div>
        <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-x-7.5 md:gap-y-20 gap-y-12">
          {featuredPost.map((post, index) => (
            <div key={index + 1} className="shadow-xl rounded-sm">
              <div className="relative">
                <Image
                  src={post.image}
                  alt={`product-${index}`}
                  width={348}
                  height={300}
                  className="mx-auto w-full"
                />
                <span className="absolute top-5 left-5 uppercase bg-[#E74040] shadow-md rounded-[3px] px-2.5 text-white font-bold text-sm">
                  {post.tag}
                </span>
              </div>
              <div className="flex flex-col items-start justify-start p-[25px] gap-2.5">
                <div className="w-full flex justify-start gap-[15px]">
                  <span className="text-xs  text-[#8EC2F2]">Google</span>
                  <span className="text-xs  text-[#737373]">Trending</span>
                  <span className="text-xs text-[#737373]">News</span>
                </div>
                <div>
                  <p className="text-left text-xl text-theme">{post.name}</p>
                  <p className="text-left text-xl text-theme">(L'integral)</p>
                </div>
                <p className="text-[#737373] text-sm">{post.desc}</p>
                <div className="w-full flex justify-between items-center py-[15px]">
                  <div className="flex gap-2 items-center">
                    <AlarmClock size={16} color="#23A6F0" />
                    <span className="text-xs">{post.date}</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <ChartArea size={16} color="#23856D" />
                    <span className="text-xs">{post.noOfComment} comments</span>
                  </div>
                </div>
                <Link
                  href="#"
                  className="flex items-center gap-2 font-bold text-[#737373] text-sm"
                >
                  Learn More <ChevronRight size={16} color="#23A6F0" />{" "}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedPostSection;
