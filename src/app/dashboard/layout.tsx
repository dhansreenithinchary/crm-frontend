"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#0B0B0B] text-white">

      {/* MOBILE SIDEBAR OVERLAY */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
          fixed z-50 top-0 left-0 h-full w-64 bg-[#0B0B0B]
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:flex
        `}
      >
        <Sidebar closeSidebar={() => setOpen(false)} />
      </div>

      {/* MAIN */}
      <div className="flex flex-col flex-1">
        <Navbar toggleSidebar={() => setOpen(!open)} />
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}