import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addComplaint } from "../store";
import { COMPLAINT_CATEGORIES } from "../constants";
import { badgeClass } from "../utils";

export default function ResidentComplaints() {
  const currentUser = useSelector((s) => s.auth.currentUser);
  const complaints  = useSelector((s) => s.complaints.list);
  const dispatch    = useDispatch();

  const [category,     setCategory]    = useState("Plumbing");
  const [description,  setDescription] = useState("");
  const [cFormError,   setCFormError]   = useState("");
  const [cFormSuccess, setCFormSuccess] = useState("");

  const myComplaints = complaints.filter((c) => c.residentId === currentUser.id);

  function handleRaiseComplaint() {
    setCFormError(""); setCFormSuccess("");
    if (!description.trim()) { setCFormError("Please describe the issue before submitting."); return; }
    dispatch(addComplaint({
      id: Date.now(), residentId: currentUser.id, residentName: currentUser.name, flat: currentUser.flat,
      category, description: description.trim(),
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Open",
    }));
    setDescription("");
    setCFormSuccess("Your complaint has been submitted!"); setTimeout(() => setCFormSuccess(""), 3000);
  }

  return (
    <>
      <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
        <div className="text-base font-bold mb-4 text-gray-700"> Raise a Complaint</div>
        {cFormError   && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-lg text-xs mb-4">⚠️ {cFormError}</div>}
        {cFormSuccess && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2.5 rounded-lg text-xs mb-4">✅ {cFormSuccess}</div>}
        <div className="mb-4">
          <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">Category</label>
          <select className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none font-[inherit]" value={category} onChange={(e) => setCategory(e.target.value)}>
            {COMPLAINT_CATEGORIES.map((cat) => <option key={cat}>{cat}</option>)}
          </select>
        </div>
        <div className="mb-4">
          <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">Description</label>
          <textarea className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none font-[inherit] min-h-[90px] resize-y" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the problem in detail..." />
        </div>
        <button className="bg-indigo-600 text-white border-none rounded-lg px-5 py-2.5 text-sm font-semibold cursor-pointer font-[inherit] hover:bg-indigo-700 transition-colors" onClick={handleRaiseComplaint}>Submit Complaint</button>
      </div>

      <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
        <div className="text-base font-bold mb-4 text-gray-700"> My Complaints ({myComplaints.length})</div>
        {myComplaints.length === 0
          ? <div className="text-center py-6 text-gray-400 text-xs">You have not raised any complaints yet.</div>
          : myComplaints.map((c) => (
            <div key={c.id} className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 mb-2.5">
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                <span className="bg-purple-100 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-full text-[10px] font-bold">{c.category}</span>
                <span className={badgeClass(c.status)}>{c.status}</span>
                <span className="text-[10px] text-gray-400 ml-auto">{c.date}</span>
              </div>
              <div className="text-xs text-gray-500 leading-relaxed">{c.description}</div>
            </div>
          ))}
      </div>
    </>
  );
}
