"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { AgGridReact } from "ag-grid-react";

import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";

// Register all community features
ModuleRegistry.registerModules([AllCommunityModule]);

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const createUser = async () => {
    if (!name || !email || !password) {
      toast.error("Fill all fields");
      return;
    }

    await axios.post("http://localhost:5000/api/users", {
      name,
      email,
      password,
    });

    toast.success("Employee added 🚀");

    setName("");
    setEmail("");
    setPassword("");
    setShowModal(false);

    fetchUsers();
  };

  const toggleStatus = async (id: string, current: boolean) => {
    await axios.put(`http://localhost:5000/api/users/${id}/status`, {
      active: !current,
    });

    toast.success("Status updated");
    fetchUsers();
  };

  const resetPassword = async (id: string) => {
    await axios.put(`http://localhost:5000/api/users/${id}/reset-password`);

    toast.success("Password reset");
  };

  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: (params: any) => params.node.rowIndex + 1,
      width: 90,
    },
    { field: "name", headerName: "Name", flex: 1 },
    { field: "email", headerName: "Email", flex: 1 },

    {
      headerName: "Status",
      field: "active",
      cellRenderer: (params: any) => (
        <button
          onClick={() => toggleStatus(params.data._id, params.value)}
          className={`px-3 py-1 rounded-full text-xs ${
            params.value
              ? "bg-green-600 text-white"
              : "bg-gray-600 text-white"
          }`}
        >
          {params.value ? "Active" : "Inactive"}
        </button>
      ),
    },

    {
      headerName: "Actions",
      cellRenderer: (params: any) => (
        <button
          onClick={() => resetPassword(params.data._id)}
          className="text-[#D4AF37] hover:underline text-sm"
        >
          Reset Password
        </button>
      ),
    },
  ];

  return (
    <div className="pb-6 bg-[#0B0B0B] text-white">

      {/* 🔥 HEADER */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold">Users Management</h1>
          <p className="text-sm text-gray-400">
            Manage employees and access controls
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#D4AF37] text-black px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
        >
          + Add Employee
        </button>
      </div>

      {/* 🔥 TABLE */}
      <div
        className="ag-theme-alpine-dark h-[480px] overflow-hidden border border-[#000]"
      >
        <AgGridReact
          theme="legacy"
          rowData={users}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50, 100]} // ✅ FIX
        />
      </div>

      {/* 🔥 MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">

          <div className="bg-[#121212] p-6 rounded-xl w-full max-w-md border border-[#1f1f1f]">

            <h2 className="text-lg mb-4">Add Employee</h2>

            <div className="space-y-3">

              <input
                placeholder="Name"
                className="w-full p-3 rounded-lg bg-black border border-gray-700"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <input
                placeholder="Email"
                className="w-full p-3 rounded-lg bg-black border border-gray-700"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                placeholder="Password"
                type="password"
                className="w-full p-3 rounded-lg bg-black border border-gray-700"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-sm bg-gray-700 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={createUser}
                className="px-4 py-2 text-sm bg-[#D4AF37] text-black rounded-lg"
              >
                Save
              </button>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}