import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateComplaintStatus } from "../store";
import { badgeClass } from "../utils";

export default function AdminComplaints() {
  const complaints = useSelector((s) => s.complaints.list);
  const dispatch   = useDispatch();

  const openCount       = complaints.filter((c) => c.status === "Open").length;
  const inProgressCount = complaints.filter((c) => c.status === "In Progress").length;
  const resolvedCount   = complaints.filter((c) => c.status === "Resolved").length;

  return (
    <>
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-center shadow-sm">
          <div className="text-[32px] font-extrabold text-red-600">{openCount}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">Open</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-center shadow-sm">
          <div className="text-[32px] font-extrabold text-yellow-600">{inProgressCount}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">In Progress</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-center shadow-sm">
          <div className="text-[32px] font-extrabold text-green-600">{resolvedCount}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">Resolved</div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
        <div className="text-base font-bold mb-4 text-gray-700"> All Complaints ({complaints.length})</div>
        {complaints.length === 0
          ? <div className="text-center py-6 text-gray-400 text-xs">No complaints raised yet.</div>
          : complaints.map((c) => (
            <div key={c.id} className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 mb-2.5">
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                <strong className="text-xs text-gray-800">{c.residentName}</strong>
                <span className="inline-block bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full text-[11px] font-semibold">Flat {c.flat}</span>
                <span className="bg-purple-100 text-purple-800 border border-purple-200 px-2 py-0.5 rounded-full text-[10px] font-bold">{c.category}</span>
                <span className={badgeClass(c.status)}>{c.status}</span>
                <span className="text-[10px] text-gray-400 ml-auto">{c.date}</span>
              </div>
              <div className="text-xs text-gray-500 leading-relaxed">{c.description}</div>
              <div className="flex items-center gap-1.5 mt-2 text-[11px] text-gray-500">
                <span>Change status:</span>
                <select
                  className="border border-gray-200 rounded-md px-2 py-1 text-[11px] text-gray-800 bg-white font-[inherit] cursor-pointer"
                  value={c.status}
                  onChange={(e) => dispatch(updateComplaintStatus({ id: c.id, status: e.target.value }))}
                >
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </select>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
