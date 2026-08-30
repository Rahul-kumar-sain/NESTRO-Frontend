"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FiHome,
  FiGrid,
  FiLayers,
  FiLock,
  FiAlertTriangle,
  FiFileText,
  FiClipboard,
  FiMenu,
} from "react-icons/fi";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  const sidebarItems = [
    {
      title: "Main",
      items: [
        {
          name: "Dashboards",
          icon: FiHome,
          path: "/dashboard",
        },
      ],
    },
    {
      title: "Web Apps",
      items: [
        {
          name: "Apps",
          icon: FiGrid,
          path: "/apps",
        },
        {
          name: "Categories",
          icon: FiLayers,
          path: "/category",
        },
      ],
    },
    {
      title: "Pages",
      items: [
        {
          name: "Authentication",
          icon: FiLock,
          path: "/authentication",
        },
        {
          name: "Error",
          icon: FiAlertTriangle,
          path: "/error",
        },
        {
          name: "Pages",
          icon: FiFileText,
          path: "/pages",
        },
      ],
    },
    {
      title: "General",
      items: [
        {
          name: "Forms",
          icon: FiClipboard,
          path: "/forms",
        },
      ],
    },
  ];

  return (
    <aside
      className={`${
        open ? "w-64" : "w-20"
      } h-screen bg-[#3f467e] text-white sticky top-0 left-0 overflow-y-auto transition-all duration-300`}
    >
      {/* Logo */}
      <div className="h-24 flex items-center justify-between px-4 border-b border-white/10">
        {open && (
          <h1 className="text-3xl font-bold tracking-wide">
            NESTRO
          </h1>
        )}

        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg hover:bg-white/10 transition"
        >
          <FiMenu size={24} />
        </button>
      </div>

      {/* Menu */}
      <div className="px-4 py-6">
        {sidebarItems.map((section) => (
          <div key={section.title} className="mb-8">
            {open && (
              <p className="text-xs text-gray-400 uppercase mb-4 px-2">
                {section.title}
              </p>
            )}

            <div className="space-y-2">
              {section.items.map((item) => {
                const Icon = item.icon;

                // Dashboard always highlighted
                const isDashboard =
                  item.name === "Dashboards";

                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                      isDashboard
                        ? "bg-white/10 font-semibold"
                        : "hover:bg-white/10"
                    }`}
                  >
                    <Icon size={20} />

                    {open && (
                      <span className="whitespace-nowrap">
                        {item.name}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}