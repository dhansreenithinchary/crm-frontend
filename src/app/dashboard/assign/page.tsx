"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function AssignPage() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [count, setCount] = useState("");
  const [unassigned, setUnassigned] = useState(0);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/users");
    setUsers(res.data);
  };

  const fetchUnassigned = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/leads/unassigned-count"
    );
    setUnassigned(res.data.count);
  };

  useEffect(() => {
    fetchUsers();
    fetchUnassigned();
  }, []);

  const assignLeads = async () => {
    if (!selectedUser || !count) {
      toast.error("Select user and count");
      return;
    }

    if (Number(count) > unassigned) {
      toast.error("Not enough leads available");
      return;
    }

    const res = await axios.post(
      "http://localhost:5000/api/leads/auto-assign",
      {
        userId: selectedUser,
        count: Number(count),
      }
    );

    toast.success(res.data.message);

    setCount("");
    fetchUnassigned();
  };

  return (
    <div>

      <h1 className="text-2xl font-bold text-[#D4AF37] mb-6">
        Assign Leads
      </h1>
      <button
        onClick={() => (window.location.href = "/dashboard/history")}
        className="mb-4 bg-[#121212] border border-[#1f1f1f] px-4 py-2 rounded text-sm hover:bg-[#1a1a1a]"
      >
        View Assign History
      </button>

      {/* 🔥 AVAILABLE */}
      <div className="mb-4 text-sm text-gray-400">
        Unassigned Leads:{" "}
        <span className="text-[#D4AF37] font-semibold">
          {unassigned}
        </span>
      </div>

      <div className="bg-[#121212] p-6 rounded-xl border border-[#1f1f1f] max-w-xl">

        <select
          className="w-full p-3 mb-4 rounded-lg bg-black border border-gray-700"
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">Select Employee</option>
          {users.map((u: any) => (
            <option key={u._id} value={u._id}>
              {u.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Enter leads (max 300/day)"
          className="w-full p-3 mb-4 rounded-lg bg-black border border-gray-700"
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />

        <button
          onClick={assignLeads}
          className="w-full bg-[#D4AF37] text-black py-3 rounded-lg"
        >
          Assign Leads
        </button>

      </div>

    </div>
  );
}