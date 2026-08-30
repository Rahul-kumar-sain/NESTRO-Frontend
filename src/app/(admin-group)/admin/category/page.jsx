"use client";

import { useState } from "react";
import {
  FiSearch,
  FiMoreVertical,
  FiEdit,
  FiEye,
  FiTrash2,
  FiPlus,
} from "react-icons/fi";

export default function AdminTable() {
  const [openDropdown, setOpenDropdown] = useState(null);

  const users = [
    {
      id: "#1001",
      name: "Rahul Kumar",
      email: "rahul@gmail.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: "#1002",
      name: "Amit Sharma",
      email: "amit@gmail.com",
      role: "Editor",
      status: "Active",
    },
    {
      id: "#1003",
      name: "Rohit Verma",
      email: "rohit@gmail.com",
      role: "User",
      status: "Inactive",
    },
    {
      id: "#1004",
      name: "Ankit Singh",
      email: "ankit@gmail.com",
      role: "Admin",
      status: "Active",
    },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Users Management
          </h2>
          <p className="text-gray-500 text-sm">
            Manage all users from here
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search user..."
              className="pl-10 pr-4 py-2 border rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Add Button */}
          <button className="flex items-center gap-2 bg-[#3f467e] text-white px-4 py-2 rounded-xl hover:opacity-90">
            <FiPlus />
            Add User
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-gray-500 text-sm">
              <th className="text-left py-4">ID</th>
              <th className="text-left py-4">User</th>
              <th className="text-left py-4">Role</th>
              <th className="text-left py-4">Status</th>
              <th className="text-center py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr
                key={user.id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="py-4">{user.id}</td>

                <td className="py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-semibold text-indigo-700">
                      {user.name.charAt(0)}
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-800">
                        {user.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-4">{user.role}</td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      user.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.status}
                  </span>
                </td>

                {/* Action Dropdown */}
                <td className="py-4 text-center relative">
                  <button
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === index ? null : index
                      )
                    }
                    className="p-2 rounded-lg hover:bg-gray-100"
                  >
                    <FiMoreVertical />
                  </button>

                  {openDropdown === index && (
                    <div className="absolute right-5 mt-2 w-40 bg-white border rounded-xl shadow-lg z-50">
                      <button className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-50 text-left">
                        <FiEye />
                        View
                      </button>

                      <button className="w-full flex items-center gap-2 px-4 py-3 hover:bg-gray-50 text-left">
                        <FiEdit />
                        Edit
                      </button>

                      <button className="w-full flex items-center gap-2 px-4 py-3 hover:bg-red-50 text-red-600 text-left">
                        <FiTrash2 />
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}