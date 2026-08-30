"use client";

import Link from "next/link";
import { use } from "react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-white to-slate-200 px-4">
      <div className="max-w-xl w-full text-center">
        
        {/* Card */}
        <div className="bg-white/80 backdrop-blur-lg shadow-2xl rounded-3xl p-10 border border-gray-200">
          
          {/* 404 */}
          <h1 className="text-8xl md:text-9xl font-extrabold bg-gradient-to-r from-black to-gray-500 bg-clip-text text-transparent">
            404
          </h1>

          {/* Heading */}
          <h2 className="mt-4 text-3xl font-bold text-gray-800">
            Oops! Page Not Found
          </h2>

          {/* Description */}
          <p className="mt-4 text-gray-500 leading-relaxed">
            The page you're looking for doesn't exist, may have been
            moved, or the URL might be incorrect.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-6 py-3 rounded-xl bg-black text-white font-medium hover:scale-105 transition-all duration-300"
            >
              🏠 Back to Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="px-6 py-3 rounded-xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 transition-all duration-300"
            >
              ← Go Back
            </button>
          </div>

          {/* Bottom Text */}
          <div className="mt-8 border-t pt-6">
            <p className="text-sm text-gray-400">
              Error Code: 404 | Resource Not Found
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}