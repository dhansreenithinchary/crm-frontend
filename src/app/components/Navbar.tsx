"use client";

import { Bell, Menu } from "lucide-react";
import { useState, useEffect } from "react"; // ✅ added useEffect
import { usePathname } from "next/navigation";
import axios from "axios"; // ✅ added axios

export default function Navbar({ toggleSidebar }: any) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // 🔔 NEW STATE
  const [notifications, setNotifications] = useState([]);

  // 🔥 FETCH NOTIFICATIONS
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    if (user?._id) {
      axios
        .get(`http://localhost:5000/api/notifications?userId=${user._id}`)
        .then((res) => setNotifications(res.data))
        .catch(() => {});
    }
  }, []);

  const getTitle = () => {
    if (pathname.includes("leads")) return "Leads";
    if (pathname.includes("import")) return "Import Leads";
    if (pathname.includes("users")) return "Users";
    return "Dashboard";
  };

  return (
    <div className="w-full h-18 bg-[#0B0B0B] border-b border-[#1f1f1f] flex items-center justify-between px-4 sm:px-6 relative">

      {/* LEFT */}
      <div className="flex items-center gap-3">

        {/* HAMBURGER */}
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-lg bg-[#121212] hover:bg-[#1a1a1a]"
        >
          <Menu size={18} />
        </button>

        {/* TITLE */}
        <h2 className="text-lg font-semibold text-white">
          {getTitle()}
        </h2>
      </div>

      {/* RIGHT */}
      <div className="relative">
        <div
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg bg-[#121212] hover:bg-[#1a1a1a] cursor-pointer"
        >
          <Bell size={18} />
        </div>

        {/* DROPDOWN */}
        {open && (
          <div className="absolute top-12 right-0 w-72 bg-[#121212] border border-[#1f1f1f] rounded-xl shadow-xl p-4">
            <p className="text-sm font-semibold mb-3">Notifications</p>

            {/* 🔔 DYNAMIC CONTENT */}
            {notifications.length === 0 ? (
              <div className="text-sm text-gray-400">
                No new notifications
              </div>
            ) : (
              <div className="max-h-60 overflow-y-auto">
                {notifications.map((n: any) => (
                  <div
                    key={n._id}
                    className="text-sm border-b border-[#1f1f1f] py-2"
                  >
                    {n.message}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}