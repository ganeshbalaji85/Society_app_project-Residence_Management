import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addResident, deleteResident, removeComplaintsByResident, removeVisitorsByResident } from "../store";

export default function AdminResidents() {
  const residents = useSelector((s) => s.residents.list);
  const dispatch  = useDispatch();
  const [newName, setNewName]         = useState("");
  const [newFlat, setNewFlat]         = useState("");
  const [formError,   setFormError]   = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  function handleAddResident() {
    setFormError(""); setFormSuccess("");
    if (!newName.trim() || !newFlat.trim()) { setFormError("Please fill both Name and Flat Number."); return; }
    if (residents.find((r) => r.flat.toLowerCase() === newFlat.trim().toLowerCase())) {
      setFormError(`Flat "${newFlat.trim()}" already exists.`); return;
    }
    dispatch(addResident({ id: Date.now(), name: newName.trim(), flat: newFlat.trim() }));
    setNewName(""); setNewFlat("");
    setFormSuccess("Resident added successfully!"); setTimeout(() => setFormSuccess(""), 3000);
  }

  function handleDeleteResident(id) {
    dispatch(deleteResident(id));
    dispatch(removeComplaintsByResident(id));
    dispatch(removeVisitorsByResident(id));
  }

  return (
    <>
      <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
        <div className="text-base font-bold mb-4 text-gray-700"> Add New Resident</div>
        {formError   && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2.5 rounded-lg text-xs mb-4">⚠️ {formError}</div>}
        {formSuccess && <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2.5 rounded-lg text-xs mb-4">✅ {formSuccess}</div>}
        <div className="grid grid-cols-2 gap-3.5 mb-1">
          <div className="mb-4">
            <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">Full Name</label>
            <input className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none font-[inherit]" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Messi" />
          </div>
          <div className="mb-4">
            <label className="block text-[11px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">Flat Number</label>
            <input className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-900 outline-none font-[inherit]" value={newFlat} onChange={(e) => setNewFlat(e.target.value)} placeholder="e.g. M-10" />
          </div>
        </div>
        <button className="bg-indigo-600 text-white border-none rounded-lg px-5 py-2.5 text-sm font-semibold cursor-pointer font-[inherit] hover:bg-indigo-700 transition-colors" onClick={handleAddResident}>Add Resident</button>
      </div>

      <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
        <div className="text-base font-bold mb-4 text-gray-700"> All Residents ({residents.length})</div>
        {residents.length === 0
          ? <div className="text-center py-6 text-gray-400 text-xs">No residents added yet.</div>
          : residents.map((r) => (
            <div key={r.id} className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}>
                  {r.name[0]}
                </div>
                <div>
                  <span className="font-semibold text-sm text-gray-800">{r.name}</span>
                  <span className="inline-block bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full text-[11px] font-semibold ml-2">Flat {r.flat}</span>
                </div>
              </div>
              <button className="bg-red-50 text-red-600 border border-red-200 rounded-lg px-3 py-1.5 text-[11px] font-semibold cursor-pointer font-[inherit] hover:bg-red-100 transition-colors" onClick={() => handleDeleteResident(r.id)}>Remove</button>
            </div>
          ))}
      </div>
    </>
  );
}
