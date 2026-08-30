import "../globals.css";

import Header from "@/components/admin/Header";
import Footer from "@/components/admin/Footer";
import Sidebar from "@/components/admin/Sidebar";

export const metadata = {
  title: "Admin Panel",
  description: "Admin Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Content Area */}
      <div className="flex flex-col flex-1">
        <Header />

        <main className="flex-1 p-6 bg-gray-100">
          {children}
        </main>

        <Footer />
      </div>
    </div>
  );
}