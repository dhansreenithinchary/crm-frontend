"use client";

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { UploadCloud, FileText, X } from "lucide-react";

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {
    if (!file) {
      toast.error("Please select a CSV file");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("file", file);

      await axios.post("http://localhost:5000/api/leads/import", formData);

      toast.success("Leads imported successfully 🚀");
      setFile(null);
    } catch (err) {
      toast.error("Upload failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden text-white flex flex-col">

      {/* MAIN */}
      <div className="flex-1 flex justify-center px-6 pt-10">

  <div className="w-full max-w-2xl">

    {/* UPLOAD BOX */}
    <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#222] rounded-2xl h-[200px] cursor-pointer hover:border-[#D4AF37] transition">

      <UploadCloud size={40} className="text-gray-500 mb-3" />

      <p className="text-base font-medium">
        Click or drag & drop
      </p>

      <p className="text-xs text-gray-400">
        CSV only • Max 5MB
      </p>

      <input
        type="file"
        accept=".csv"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="hidden"
      />
    </label>

    {/* FILE */}
    {file && (
      <div className="mt-4 flex items-center justify-between bg-[#111] p-3 rounded-lg border border-[#222]">
        <div className="flex items-center gap-3">
          <FileText className="text-[#D4AF37]" size={18} />
          <div>
            <p className="text-sm">{file.name}</p>
            <p className="text-xs text-gray-400">
              {(file.size / 1024).toFixed(2)} KB
            </p>
          </div>
        </div>

        <button onClick={() => setFile(null)}>
          <X size={16} className="text-gray-400 hover:text-red-400" />
        </button>
      </div>
    )}

    {/* BUTTON */}
    <button
      onClick={uploadFile}
      disabled={loading}
      className={`w-full mt-5 py-2.5 rounded-lg font-semibold text-sm ${
        loading
          ? "bg-gray-700 cursor-not-allowed"
          : "bg-[#D4AF37] text-black"
      }`}
    >
      {loading ? "Uploading..." : "Upload & Import Leads"}
    </button>

  </div>
</div>
    </div>
  );
}