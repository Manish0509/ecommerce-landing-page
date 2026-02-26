"use client";
import {
  ChevronDown,
  Facebook,
  Heart,
  Instagram,
  Mail,
  Phone,
  Search,
  ShoppingCart,
  Twitter,
  User,
  Youtube,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import MobileHeader from "./MobileHeader";
import { useMediaQuery } from "react-responsive";

const Header = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const [activePage, setActivePage] = useState("Shop");

  const headerMenu = [
    {
      title: "Home",
      link: "#",
    },
    {
      title: "Shop",
      link: "#",
    },
    {
      title: "About",
      link: "#",
    },
    {
      title: "Blog",
      link: "#",
    },
    {
      title: "Contact",
      link: "#",
    },
    {
      title: "Pages",
      link: "#",
    },
  ];

  return isMobile ? (
    <MobileHeader />
  ) : (
    <div className="hidden md:block">
      <div className="sticky top-0 z-50">
        <div className="bg-[#252B42] md:flex hidden">
          <div className="container max-w-360 mx-auto text-white font-bold text-sm leading-6 pt-[9px] pb-[3px] px-6">
            <div className="flex items-center justify-between">
              <div className="flex gap-2.5">
                <div className="flex items-center gap-1.25 p-2.5">
                  <Phone size={16} />
                  (225) 555-0118
                </div>
                <div className="flex items-center gap-1.25 p-2.5">
                  <Mail size={16} />
                  michelle.rivera@example.com
                </div>
              </div>
              <div>Follow Us and get a chance to win 80% off</div>
              <div className="flex gap-2.5">
                <p>Follow Us :</p>
                <div className="flex items-center gap-1.5">
                  <Instagram size={16} />
                  <Twitter size={16} />
                  <Youtube size={16} />
                  <Facebook size={16} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white">
          <div className="container max-w-360 mx-auto font-bold text-sm leading-6 pt-3 pb-2 lg:pl-9.5 pl-4.5 pr-4.5">
            <div className="w-full flex items-center justify-between py-2.5 gap-10">
              <div className="text-theme text-2xl font-bold width-1/5">
                Bandage
              </div>
              <div className="w-4/5 flex justify-between">
                <div className="gap-4 md:flex hidden">
                  {headerMenu.map((linkData) => (
                    <Link
                      key={linkData?.title}
                      href={linkData?.link}
                      className={`text-[#737373] flex items-center gap-2 font-bold text-sm leading-6 ${activePage === linkData?.title ? "font-medium text-theme" : ""} `}
                      onClick={() => setActivePage(linkData?.title)}
                    >
                      {linkData?.title}{" "}
                      {activePage === linkData?.title && (
                        <ChevronDown size={20} />
                      )}
                    </Link>
                  ))}
                </div>
                <div className="text-[#23A6F0] flex items-center">
                  <div className="flex gap-1.25 px-3.75">
                    <User />
                    <Link href="#" className="text-sm font-bold leading-6">
                      Login / Register
                    </Link>
                  </div>
                  <div className="flex gap-2">
                    <div className="p-3.75">
                      <Search size={16} />
                    </div>

                    <div className="p-3.75 flex gap-1">
                      <ShoppingCart size={16} />
                      <span className="text-xs">1</span>
                    </div>
                    <div className="p-3.75 flex gap-1">
                      <Heart size={16} />
                      <span className="text-xs">1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
