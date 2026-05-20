import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateVisitorStatus } from "../store";
import VisitorCard from "../components/VisitorCard";

export default function AdminVisitors() {
  const visitors = useSelector((s) => s.visitors.list);
  const dispatch = useDispatch();

  const expectedCount = visitors.filter((v) => v.status === "Expected").length;
  const arrivedCount  = visitors.filter((v) => v.status === "Arrived").length;
  const deniedCount   = visitors.filter((v) => v.status === "Denied").length;

  return (
    <>
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-center shadow-sm">
          <div className="text-[32px] font-extrabold text-blue-700">{expectedCount}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">Expected</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-center shadow-sm">
          <div className="text-[32px] font-extrabold text-green-600">{arrivedCount}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">Arrived</div>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3.5 text-center shadow-sm">
          <div className="text-[32px] font-extrabold text-red-600">{deniedCount}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-1">Denied</div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 mb-5 shadow-sm border border-gray-200">
        <div className="text-base font-bold mb-4 text-gray-700"> All Visitor Registrations ({visitors.length})</div>
        {visitors.length === 0
          ? <div className="text-center py-6 text-gray-400 text-xs">No visitors registered yet.</div>
          : visitors.map((v) => (
            <VisitorCard
              key={v.id} v={v} showResident={true} isAdmin={true}
              onStatus={(id, status) => dispatch(updateVisitorStatus({ id, status }))}
            />
          ))}
      </div>
    </>
  );
}
