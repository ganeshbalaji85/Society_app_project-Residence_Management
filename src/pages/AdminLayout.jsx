import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Topbar from "../components/Topbar";
import AdminResidents from "./AdminResidents";
import AdminComplaints from "./AdminComplaints";
import AdminVisitors from "./AdminVisitors";

export default function AdminLayout() {
  const path = window.location.hash.replace("#", "");
  const tabFromPath = path.includes("complaints") ? "complaints" : path.includes("visitors") ? "visitors" : "residents";
  const [activeTab, setActiveTab] = useState(tabFromPath);

  const tabs = [
    { key: "residents",  label: " Residents",  path: "/admin/residents"  },
    { key: "complaints", label: " Complaints", path: "/admin/complaints" },
    { key: "visitors",   label: " Gate Log",   path: "/admin/visitors"   },
  ];

  return (
    <div className="min-h-screen bg-[#e3e1d7] font-[Segoe_UI,Tahoma,sans-serif] text-gray-900">
      <Topbar activeTab={activeTab} setActiveTab={setActiveTab} tabs={tabs} />
      <div className="max-w-[860px] mx-auto px-5 pb-7">
        <Routes>
          <Route path="residents"  element={<AdminResidents />} />
          <Route path="complaints" element={<AdminComplaints />} />
          <Route path="visitors"   element={<AdminVisitors />} />
          <Route path="*"          element={<Navigate to="/admin/residents" replace />} />
        </Routes>
      </div>
    </div>
  );
}
