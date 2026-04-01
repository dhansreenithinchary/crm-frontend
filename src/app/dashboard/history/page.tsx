"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [users, setUsers] = useState([]);

  const [selectedUser, setSelectedUser] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const [todayTotal, setTodayTotal] = useState(0);

  // ✅ FETCH USERS
  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/users");
    setUsers(res.data);
  };

  // ✅ FETCH HISTORY (CORRECT)
  const fetchHistory = async () => {
    try {
      let url = "http://localhost:5000/api/users/assign-history";

      const params: string[] = [];

      // ✅ FIX 1: Send userId (NOT name)
      if (selectedUser) params.push(`userId=${selectedUser}`);

      // ✅ FIX 2: Date already comes as YYYY-MM-DD from input
      if (selectedDate) params.push(`date=${selectedDate}`);

      if (params.length > 0) {
        url += "?" + params.join("&");
      }

      console.log("API CALL:", url);

      const res = await axios.get(url);
      setHistory(res.data);

      // ✅ TODAY SUMMARY
      const today = new Date().toDateString();

      const total = res.data
        .filter((item: any) =>
          new Date(item.date).toDateString() === today
        )
        .reduce((sum: number, item: any) => sum + item.count, 0);

      setTodayTotal(total);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchHistory(); // initial load
  }, []);

  // ✅ EXPORT CSV
  const exportCSV = () => {
    if (history.length === 0) return;

    const csv =
      "Employee,Leads,Date\n" +
      history
        .map(
          (h: any) =>
            `${h.userId?.name},${h.count},${new Date(h.date).toLocaleString()}`
        )
        .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "assign-history.csv";
    a.click();
  };

  return (
    <div>

      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">
        Assign History
      </h1>

      {/* FILTERS */}
      <div className="flex flex-wrap gap-3 mb-4">

        {/* ✅ FIXED USER DROPDOWN */}
        <select
          className="p-2 bg-[#121212] border border-[#1f1f1f] rounded"
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">All Employees</option>
          {users.map((u: any) => (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          ))}
        </select>

        {/* ✅ DATE (AUTO CORRECT FORMAT) */}
        <input
          type="date"
          className="p-2 bg-[#121212] border border-[#1f1f1f] rounded text-white"
          onChange={(e) => setSelectedDate(e.target.value)}
        />

        {/* SEARCH */}
        <button
          onClick={fetchHistory}
          className="bg-[#D4AF37] text-black px-4 rounded font-semibold"
        >
          Search
        </button>

        {/* DOWNLOAD */}
        <button
          onClick={exportCSV}
          className="bg-[#121212] border border-[#1f1f1f] px-4 rounded hover:bg-[#1a1a1a]"
        >
          ⬇ Download
        </button>

      </div>

      {/* SUMMARY */}
      <div className="mb-4 text-sm text-gray-400">
        Today Assigned:{" "}
        <span className="text-[#D4AF37] font-semibold">
          {todayTotal}
        </span>
      </div>

      {/* TABLE */}
      <div className="bg-[#121212] rounded-xl border border-[#1f1f1f]">

        <div className="grid grid-cols-3 p-4 text-gray-400 border-b border-[#1f1f1f]">
          <span>Employee</span>
          <span>Leads</span>
          <span>Date</span>
        </div>

        {history.length === 0 ? (
          <p className="p-4 text-gray-400">No data found</p>
        ) : (
          history.map((h: any) => (
            <div
              key={h._id}
              className="grid grid-cols-3 p-4 border-b border-[#1f1f1f]"
            >
              <span>{h.userId?.name}</span>
              <span className="text-[#D4AF37]">{h.count}</span>
              <span className="text-gray-400">
                {new Date(h.date).toLocaleString()}
              </span>
            </div>
          ))
        )}

      </div>

    </div>
  );
}