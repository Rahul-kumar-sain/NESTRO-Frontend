import React from "react";
import {
  FiUsers,
  FiShoppingCart,
  FiDollarSign,
  FiActivity,
} from "react-icons/fi";

export default function Page() {
  const stats = [
    {
      title: "Total Users",
      value: "1,250",
      icon: FiUsers,
    },
    {
      title: "Orders",
      value: "356",
      icon: FiShoppingCart,
    },
    {
      title: "Revenue",
      value: "$12,450",
      icon: FiDollarSign,
    },
    {
      title: "Activity",
      value: "89%",
      icon: FiActivity,
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Page Heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>
        <p className="text-gray-500">
          Welcome back, Admin 👋
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-bold mt-2 text-gray-800">
                    {item.value}
                  </h2>
                </div>

                <div className="w-14 h-14 rounded-xl bg-indigo-100 flex items-center justify-center">
                  <Icon
                    size={24}
                    className="text-indigo-600"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold mb-4">
          Recent Activity
        </h2>

        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-gray-50">
            New user registered.
          </div>

          <div className="p-4 rounded-xl bg-gray-50">
            New order received.
          </div>

          <div className="p-4 rounded-xl bg-gray-50">
            Product updated successfully.
          </div>
        </div>
      </div>
    </div>
  );
}