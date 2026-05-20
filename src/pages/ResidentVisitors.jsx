import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addVisitor, updateVisitorStatus, deleteVisitor } from "../store";
import { VISITOR_PURPOSES } from "../constants";
import VisitorCard from "../components/VisitorCard";

export default function ResidentVisitors() {
  const currentUser = useSelector((s) => s.auth.currentUser);
  const visitors    = useSelector((s) => s.visitors.list);
  const dispatch    = useDispatch();

  const [visitorName,  setVisitorName]  = useState("");
  const [purpose,      setPurpose]      = useState("Guest");
  const [expectedDate, setExpectedDate] = useState("");
  const [vFormError,   setVFormError]   = useState("");
  const [vFormSuccess, setVFormSuccess] = useState("");

  const myVisitors = visitors.filter((v) => v.residentId === currentUser.id);

  function handleRegisterVisitor() {
    setVFormError(""); setVFormSuccess("");
    if (!visitorName.trim()) { setVFormError("Please enter the visitor's name."); return; }
    if (!expectedDate)       { setVFormError("Please select an expected date."); return; }
    dispatch(addVisitor({
      id: Date.now(), residentId: currentUser.id, residentName: currentUser.name, flat: currentUser.flat,
      visitorName: visitorName.trim(), purpose, expectedDate,
      registeredOn: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      status: "Expected",
    }));
    setVisitorName(""); setExpectedDate("");
    setVFormSuccess("Visitor registered successfully!"); setTimeout(() => setVFormSuccess(""), 3000);
  }

  return (
    <>
      <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
        <div className="text-base font-bold mb-4 text-gray-700"> Register a Visitor</div>
        {vFormError   && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-lg text-xs mb-4">⚠️ {vFormError}</div>}
        {vFormSuccess && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2.5 rounded-lg text-xs mb-4">✅ {vFormSuccess}</div>}
        <div className="grid grid-cols-2 gap-3.5 mb-1">
          <div className="mb-4">
            <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">Visitor Name</label>
            <input className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none font-[inherit]" value={visitorName} onChange={(e) => setVisitorName(e.target.value)} placeholder="e.g. Dhanush" />
          </div>
          <div className="mb-4">
            <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">Purpose of Visit</label>
            <select className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none font-[inherit]" value={purpose} onChange={(e) => setPurpose(e.target.value)}>
              {VISITOR_PURPOSES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">Expected Date</label>
          <input className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none font-[inherit]" type="date" value={expectedDate} onChange={(e) => setExpectedDate(e.target.value)} min={new Date().toISOString().split("T")[0]} />
        </div>
        <button className="bg-indigo-600 text-white border-none rounded-lg px-5 py-2.5 text-sm font-semibold cursor-pointer font-[inherit] hover:bg-indigo-700 transition-colors" onClick={handleRegisterVisitor}>Register Visitor</button>
      </div>

      <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
        <div className="text-base font-bold mb-4 text-gray-700"> My Registered Visitors ({myVisitors.length})</div>
        {myVisitors.length === 0
          ? <div className="text-center py-6 text-gray-400 text-xs">You have not registered any visitors yet.</div>
          : myVisitors.map((v) => (
            <VisitorCard
              key={v.id} v={v} showResident={false}
              onStatus={(id, status) => dispatch(updateVisitorStatus({ id, status }))}
              onDelete={(id) => dispatch(deleteVisitor(id))}
            />
          ))}
      </div>
    </>
  );
}
