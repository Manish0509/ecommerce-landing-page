"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, Menu, X } from "lucide-react";

const mobileMenu = ["Home", "Product", "Pricing", "Contact"];

const MobileHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="bg-white px-4 py-4 flex items-center justify-between md:hidden">
        <div className="text-2xl font-bold text-theme">Bandage</div>

        <div className="flex items-center gap-5">
          <Search size={20} />
          <div className="relative">
            <ShoppingCart size={20} />
            <span className="absolute -top-2 -right-2 text-xs">1</span>
          </div>

          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center h-[50%] top-[60px]">
          <div className="flex flex-col gap-8 text-xl font-medium text-gray-600">
            {mobileMenu.map((item) => (
              <Link key={item} href="#" onClick={() => setIsOpen(false)}>
                {item}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default MobileHeader;
