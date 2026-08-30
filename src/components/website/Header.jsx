"use client";

import React, { useState } from "react";
import {
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLink =
    "px-3 py-1 rounded-lg text-[11px] font-medium text-gray-600 hover:bg-[#F0EBE3] hover:text-[#8B5E3C] transition-all duration-200";

  return (
  <header>
      {/* Top Header */}
      <div className="w-full h-16 px-7 flex items-center justify-between border-b border-gray-200">
        
        {/* Logo */}
        <div>
          <h1 className="text-lg font-bold tracking-widest text-[#1E1E1E]">
            NESTRO.
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4">
          <a
            href="#"
            className="px-3 py-1 rounded-lg bg-[#F0EBE3] text-[#8B5E3C] text-[11px] font-medium"
          >
            Home
          </a>

          <a href="#" className={navLink}>
            Store
          </a>

          <a href="#" className={navLink}>
            About
          </a>

          <a href="#" className={navLink}>
            Contact
          </a>

          <a href="#" className={navLink}>
            Checkout
          </a>

          <a href="#" className={navLink}>
            Sign In
          </a>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          
          {/* Search */}
          <button className="hidden sm:flex p-2 rounded-full text-gray-600 hover:bg-[#F0EBE3] hover:text-[#8B5E3C] transition-all duration-200">
            <FiSearch size={16} />
          </button>

          {/* Cart */}
          <div className="relative hidden sm:block">
            <button className="p-2 rounded-full text-gray-600 hover:bg-[#F0EBE3] hover:text-[#8B5E3C] transition-all duration-200">
              <FiShoppingBag size={16} />
            </button>

            <span className="absolute -top-1 -right-1 bg-[#8B5E3C] text-white text-[9px] h-4 w-4 rounded-full flex items-center justify-center">
              3
            </span>
          </div>

          {/* User */}
          <button className="hidden sm:flex w-8 h-8 rounded-full items-center justify-center bg-[#F0EBE3] text-[#8B5E3C] hover:bg-[#E6DED2] transition-all duration-200">
            <FiUser size={15} />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-full text-gray-600 hover:bg-[#F0EBE3] hover:text-[#8B5E3C] transition-all duration-200"
          >
            {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden px-4 py-4 flex flex-col gap-2 border-b border-gray-200">
          <a
            href="#"
            className="px-3 py-2 rounded-lg bg-[#F0EBE3] text-[#8B5E3C] text-sm font-medium"
          >
            Home
          </a>

          <a href="#" className={navLink}>
            Store
          </a>

          <a href="#" className={navLink}>
            About
          </a>

          <a href="#" className={navLink}>
            Contact
          </a>

          <a href="#" className={navLink}>
            Checkout
          </a>

          <a href="#" className={navLink}>
            Sign In
          </a>
        </div>
      )}
    </header>
  );
}