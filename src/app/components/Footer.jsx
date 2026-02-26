import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  const footerLinks = [
    {
      title: "Company Info",
      listUrls: [
        {
          title: "About Us",
          link: "#",
        },
        {
          title: "Carrier",
          link: "#",
        },
        {
          title: "We are hiring",
          link: "#",
        },
        {
          title: "Blog",
          link: "#",
        },
      ],
    },
    {
      title: "Legal",
      listUrls: [
        {
          title: "About Us",
          link: "#",
        },
        {
          title: "Carrier",
          link: "#",
        },
        {
          title: "We are hiring",
          link: "#",
        },
        {
          title: "Blog",
          link: "#",
        },
      ],
    },
    {
      title: "Features",
      listUrls: [
        {
          title: "Business Marketing",
          link: "#",
        },
        {
          title: "User Analytic",
          link: "#",
        },
        {
          title: "Live Chat",
          link: "#",
        },
        {
          title: "Unlimited Support",
          link: "#",
        },
      ],
    },
    {
      title: "Resources",
      listUrls: [
        {
          title: "IOS & Android",
          link: "#",
        },
        {
          title: "Watch a Demo",
          link: "#",
        },
        {
          title: "Customers",
          link: "#",
        },
        {
          title: "API",
          link: "#",
        },
      ],
    },
  ];

  return (
    <footer className="bg-white w-full">
      <div className="bg-[#FAFAFA] pb-1">
        <div className="max-w-[1080px] px-[15px] mx-auto py-10 border-b border-b-[#E6E6E6]">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 py-2.5">
            <div className="text-theme text-2xl font-bold">Bandage</div>

            <div className="flex items-center gap-5 text-[#23A6F0]">
              <Instagram size={16} />
              <Twitter size={16} />
              <Facebook size={16} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1080px] px-7.5 mx-auto py-12.5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7.5">
          {footerLinks.map((footerLink) => {
            return (
              <div key={footerLink.title} className="col-span-1">
                <h3 className="text-base font-bold mb-5">{footerLink.title}</h3>

                {footerLink.listUrls.map((linkData) => (
                  <Link
                    key={linkData?.title}
                    href={linkData?.link}
                    className="text-[#737373] flex items-center font-bold text-sm leading-6 mb-2.5"
                  >
                    {linkData?.title}
                  </Link>
                ))}
              </div>
            );
          })}

          <div className="col-span-1 md:col-span-2 lg:col-span-2">
            <h3 className="text-base font-bold mb-5">Get In Touch</h3>

            <div className="grid relative h-[58px]">
              <input
                className="absolute border border-[#E6E6E6] rounded-[5px] py-[15px] pl-5 pr-30 w-full"
                placeholder="Your Email"
              />
              <button className="absolute right-0 text-white bg-[#23A6F0] py-[15px] px-[22.5px] rounded-tr-[5px] rounded-br-[5px]">
                Subscribe
              </button>
            </div>

            <p className="text-[#737373] text-xs">Lore imp sum dolor Amit</p>
          </div>
        </div>
      </div>

      <div className="bg-[#FAFAFA]">
        <div className="max-w-[1080px] px-7.5 mx-auto py-[25px]">
          <p className="text-center md:text-left text-sm font-bold leading-6 text-[#737373]">
            Made With Love By Finland All Right Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
