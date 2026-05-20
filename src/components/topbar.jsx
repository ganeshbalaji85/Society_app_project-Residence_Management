import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store";

export default function Topbar({ activeTab, setActiveTab, tabs }) {
  const currentUser = useSelector((s) => s.auth.currentUser);
  const dispatch    = useDispatch();
  const navigate    = useNavigate();

  function handleLogout() { dispatch(logout()); navigate("/login", { replace: true }); }

  return (
    <>
      <div className="flex items-center justify-between px-6 sticky top-0 z-50 bg-white border-b border-gray-200 h-[60px] shadow-sm">
        <span className="text-lg font-extrabold text-indigo-600">Residence Management</span>
        <div className="flex items-center gap-2.5">
          <span className="bg-gray-100 border border-gray-200 text-gray-600 text-[11px] font-semibold px-3 py-0.5 rounded-full">
            {currentUser.name}
          </span>
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase ${
            currentUser.role === "admin"
              ? "bg-purple-50 text-purple-800 border border-purple-200"
              : "bg-green-50 text-green-800 border border-green-200"
          }`}>
            {currentUser.role}
          </span>
          <button
            onClick={handleLogout}
            className="bg-transparent border border-gray-200 text-gray-500 text-[11px] font-semibold px-3 py-1.5 rounded-lg cursor-pointer font-[inherit] hover:bg-gray-50 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-[860px] mx-auto px-5 pt-6">
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-5">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setActiveTab(t.key); navigate(t.path); }}
              className={`flex-1 rounded-lg py-2 px-3 text-[13px] font-semibold border-none cursor-pointer font-[inherit] transition-all ${
                activeTab === t.key
                  ? "bg-indigo-600 text-white shadow"
                  : "bg-transparent text-gray-600 hover:bg-gray-200"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
