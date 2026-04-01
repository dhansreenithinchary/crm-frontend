"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  Upload,
  Users,
  User,
} from "lucide-react";
import { useState } from "react";

const menu = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Leads", path: "/dashboard/leads", icon: FileText },
  { name: "Import", path: "/dashboard/import", icon: Upload },
  { name: "Users", path: "/dashboard/users", icon: Users },
];

export default function Sidebar({ closeSidebar }: any) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="h-screen w-64 bg-[#0B0B0B] border-r border-[#1f1f1f] p-4 flex flex-col">

        {/* TOP SECTION */}
        <div>
            {/* BRAND */}
            <div className="mb-12 px-2">
            <h1 className="text-xm font-extrabold text-[#D4AF37] tracking-wide">
                SUNSTONE CRM
            </h1>
            <p className="text-xs text-gray-300">MBBS Abroad</p>
            </div>

            {/* MENU */}
            <div className="flex flex-col gap-2">
            {menu.map((item) => {
                const Icon = item.icon;

                return (
                <Link key={item.name} href={item.path}>
                    <div
                    onClick={closeSidebar}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition cursor-pointer ${
                        pathname === item.path
                        ? "bg-[#D4AF37] text-black font-bold"
                        : "text-gray-300 hover:bg-[#121212] hover:text-white"
                    }`}
                    >
                    <Icon size={18} />
                    {item.name}
                    </div>
                </Link>
                );
            })}
            </div>
        </div>

        {/* 🔥 BOTTOM SECTION */}
        <div className="mt-auto space-y-4">

            {/* HELP CARD */}
            <div className="bg-[#121212] rounded-xl p-4 border border-[#1f1f1f]">
            <p className="text-[#D4AF37] font-semibold mb-3">Need Help?</p>

            <div className="bg-green-500 text-black text-center py-2 rounded-lg font-semibold cursor-pointer hover:opacity-90">
                +91 7702855208
            </div>
            </div>

            {/* USER PROFILE */}
            <div className="relative">
            <div
                onClick={() => setOpen(!open)}
                className="flex items-center gap-3 p-3 rounded-xl cursor-pointer hover:bg-[#121212]"
            >
                <div className="bg-[#1f1f1f] p-2 rounded-full">
                <User size={18} />
                </div>

                <div>
                <p className="text-sm font-medium">Admin</p>
                <p className="text-xs text-gray-500">ADMIN</p>
                </div>
            </div>

            {/* DROPDOWN */}
            {open && (
                <div className="absolute bottom-14 left-0 w-full bg-[#121212] border border-[#1f1f1f] rounded-lg shadow-lg">
                <div className="p-3 hover:bg-[#1a1a1a] cursor-pointer text-sm">
                    Profile
                </div>
                <div
                    onClick={() => {
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                    }}
                    className="p-3 hover:bg-red-500/20 cursor-pointer text-sm text-red-400"
                >
                    Logout
                </div>
                </div>
            )}
            </div>

        </div>
    </div>
  );
}