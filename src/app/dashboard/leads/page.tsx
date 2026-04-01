"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { AgGridReact } from "ag-grid-react";
import { ModuleRegistry, AllCommunityModule } from "ag-grid-community";
import { Pencil } from "lucide-react";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

// 🔥 AG GRID FIX
ModuleRegistry.registerModules([AllCommunityModule]);

export default function LeadsPage() {
  const [leads, setLeads] = useState<any[]>([]);
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [open, setOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const gridRef = useRef<any>(null);

  const [form, setForm] = useState({
    interResults: "",
    response: "",
    notes: "",
    called: false,
  });

  // 🔥 FETCH LEADS
  const fetchLeads = async () => {
    const res = await axios.get("http://localhost:5000/api/leads");
    setLeads(res.data.leads || []);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // 🔥 EDIT OPEN
  const handleEdit = (lead: any) => {
    setSelectedLead(lead);

    setForm({
      interResults: lead.interResults || "",
      response: lead.response || "",
      notes: lead.notes || "",
      called: lead.called || false,
    });

    setOpen(true);
  };

  // 🔥 UPDATE
  const handleUpdate = async () => {
    await axios.put(
      `http://localhost:5000/api/leads/${selectedLead._id}`,
      form
    );

    setOpen(false);
    fetchLeads();
  };

  // 🔥 COLUMNS
  const columnDefs = [
    {
      headerName: "S.No",
      valueGetter: (params: any) => params.node.rowIndex + 1,
      width: 90,
    },
    { headerName: "Name", field: "name", flex: 1 },
    { headerName: "Phone", field: "phone", flex: 1 },
    { headerName: "Father Name", field: "fatherName", flex: 1 },
    { headerName: "Inter Results", field: "interResults", flex: 1 },

    {
      headerName: "Assigned",
      flex: 1,
      valueGetter: (params: any) =>
        params.data.assignedTo?.name || "Unassigned",
      cellRenderer: (params: any) => (
        <span
          className={
            params.value === "Unassigned"
              ? "text-red-400"
              : "text-green-400"
          }
        >
          {params.value}
        </span>
      ),
    },

    {
      headerName: "Edit",
      width: 100,
      cellRenderer: (params: any) => (
        <button
          onClick={() => handleEdit(params.data)}
          className="text-[#D4AF37] hover:scale-110 transition"
        >
          <Pencil size={18} />
        </button>
      ),
    },
  ];

  return (
    <div className="p-2">

      <div className="flex items-center justify-between mb-4 gap-4">

        <h1 className="text-2xl font-bold text-[#D4AF37] whitespace-nowrap">
          Leads Management
        </h1>

        <input
          placeholder="Search name / phone"
          className="flex-1 max-w-md p-2 bg-black border border-[#D4AF37] rounded text-white"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

      </div>

      {/* 🔥 GRID */}
      <div className="ag-theme-alpine-dark h-[500px] overflow-hidden border border-[#000]">
        <AgGridReact
          ref={gridRef}
          theme="legacy"
          rowData={leads}
          columnDefs={columnDefs}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50, 100]} // ✅ FIX
          rowHeight={50}
          quickFilterText={searchText} 
          rowClassRules={{
            "bg-[#1a1a1a]": (params) =>
              params.rowIndex % 2 === 0,
          }}
        />
      </div>

      {/* 🔥 MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

          <div className="bg-[#121212] p-6 rounded-xl w-[400px] border border-[#1f1f1f]">

            <h2 className="text-lg mb-4 text-[#D4AF37]">
              Edit Lead
            </h2>

            <div className="flex flex-col gap-3">

              <input
                placeholder="Inter Results"
                className="p-2 bg-black border border-gray-700 rounded"
                value={form.interResults}
                onChange={(e) =>
                  setForm({ ...form, interResults: e.target.value })
                }
              />

              <select
                className="p-2 bg-black border border-gray-700 rounded"
                value={form.response}
                onChange={(e) => {
                  const value = e.target.value;

                  setForm({
                    ...form,
                    response: value,
                    called: value ? true : false, // 🔥 AUTO UPDATE
                  });
                }}
              >
                <option value="">Select Response</option>
                <option value="interested">Interested</option>
                <option value="not_interested">Not Interested</option>
                <option value="no_answer">No Answer</option>
                <option value="callback">Callback</option>
              </select>

                <textarea
                  placeholder="Notes"
                  className="p-2 bg-black border border-gray-700 rounded"
                  value={form.notes}
                  onChange={(e) => {
                    const value = e.target.value;

                    setForm({
                      ...form,
                      notes: value,
                      called: value ? true : form.called, // 🔥 AUTO
                    });
                  }}
                />

              <button
                onClick={handleUpdate}
                className="bg-[#D4AF37] text-black py-2 rounded mt-2"
              >
                Update
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}