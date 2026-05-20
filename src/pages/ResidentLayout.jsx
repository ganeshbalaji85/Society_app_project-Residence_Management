import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Topbar from "../components/Topbar";
import ResidentComplaints from "./ResidentComplaints";
import ResidentVisitors from "./ResidentVisitors";

export default function ResidentLayout() {
  const currentUser = useSelector((s) => s.auth.currentUser);
  const path = window.location.hash.replace("#", "");
  const tabFromPath = path.includes("visitors") ? "visitors" : "complaints";
  const [activeTab, setActiveTab] = useState(tabFromPath);

  const tabs = [
    { key: "complaints", label: " Complaints", path: "/resident/complaints" },
    { key: "visitors",   label: " Visitors",   path: "/resident/visitors"   },
  ];

  return (
    <div className="min-h-screen bg-[#e3e1d7] font-[Segoe_UI,Tahoma,sans-serif] text-gray-900">
      <Topbar activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs} />
      <div className="max-w-[860px] mx-auto px-5 pb-7">
        <div className="rounded-xl p-5 mb-5 text-white" style={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}>
          <div className="text-2xl font-extrabold mb-1">Flat {currentUser.flat}</div>
          <div className="text-sm opacity-90">Manage your complaints and visitor registrations</div>
        </div>
        <Routes>
          <Route path="complaints" element={<ResidentComplaints />} />
          <Route path="visitors"   element={<ResidentVisitors />} />
          <Route path="*"          element={<Navigate to="/resident/complaints" replace />} />
        </Routes>
      </div>
    </div>
  );
}
