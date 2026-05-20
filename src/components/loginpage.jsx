import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../store";
import { USERS } from "../constants";

export default function LoginPage() {
  const currentUser = useSelector((s) => s.auth.currentUser);
  const dispatch    = useDispatch();
  const navigate    = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");

  useEffect(() => {
    if (currentUser) {
      navigate(currentUser.role === "admin" ? "/admin/residents" : "/resident/complaints", { replace: true });
    }
  }, [currentUser]);

  function handleLogin() {
    const u = USERS.find((u) => u.username === username && u.password === password);
    if (!u) { setError("Wrong username or password, try again."); return; }
    setError("");
    dispatch(login(u));
    navigate(u.role === "admin" ? "/admin/residents" : "/resident/complaints", { replace: true });
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
      style={{ background: "linear-gradient(135deg, #e16136 0%, #ddadf5 100%)" }}>
      <div className="w-full max-w-md bg-[#393636] rounded-2xl p-10 shadow-2xl">
        <div className="text-center mb-1 text-[22px] font-extrabold text-gray-100">
          Residence Management System
        </div>
        <div className="text-center mb-7 text-xs text-gray-400">
          Login &amp; Maintenance Complaint &amp; Visitor Pre-Registration Gate Log
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-lg text-xs mb-4">
            ⚠️ {error}
          </div>
        )}

        <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
          Username
        </label>
        <input
          className="w-full px-3.5 py-2.5 bg-[#1a202c] border border-gray-600 rounded-lg text-gray-100 text-sm outline-none mb-4 font-[inherit]"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
          Password
        </label>
        <input
          className="w-full px-3.5 py-2.5 bg-[#1a202c] border border-gray-600 rounded-lg text-gray-100 text-sm outline-none mb-6 font-[inherit]"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white rounded-lg py-2.5 text-sm font-semibold cursor-pointer font-[inherit] hover:bg-indigo-700 transition-colors"
        >
          Sign In
        </button>

        <div className="mt-5 bg-[#1a202c] border border-gray-600 rounded-lg p-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
            Try this to login...
          </div>
          {USERS.map((u) => (
            <div key={u.id} className="flex items-center gap-1.5 mb-1 text-[11px] text-gray-400">
              <strong className="text-gray-200">{u.username}</strong>
              <span>/</span>
              <span>{u.password}</span>
              <span className={`ml-auto px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                u.role === "admin"
                  ? "bg-purple-50 text-purple-800 border border-purple-200"
                  : "bg-green-50 text-green-800 border border-green-200"
              }`}>
                {u.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
