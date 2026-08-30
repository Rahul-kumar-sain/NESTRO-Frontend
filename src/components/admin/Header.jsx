"use client";

import React from "react";
import {
  FiSearch,
  FiBell,
  FiMail,
  FiUser,
} from "react-icons/fi";

export default function Header() {
  return (
    <header className="h-20 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-50">
      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Welcome back 👋
        </p>
      </div>

      {/* Center Search */}
      <div className="hidden md:flex items-center bg-gray-100 rounded-xl px-4 py-2 w-96">
        <FiSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none ml-2 w-full"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg hover:bg-gray-100 transition">
          <FiMail size={20} />
        </button>

        <button className="p-2 rounded-lg hover:bg-gray-100 transition">
          <FiBell size={20} />
        </button>

        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-[#3f467e] text-white flex items-center justify-center">
            <FiUser />
          </div>

          <div className="hidden md:block">
            <h4 className="text-sm font-semibold">
              Rahul Kumar
            </h4>
            <p className="text-xs text-gray-500">
              Admin
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}