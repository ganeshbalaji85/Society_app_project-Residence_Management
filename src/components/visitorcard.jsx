import React from "react";
import { badgeClass } from "../utils";

export default function VisitorCard({ v, onStatus, onDelete, showResident, isAdmin }) {
  return (
    <div className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 mb-2.5">
      <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
        <strong className="text-xs text-gray-800"> {v.visitorName}</strong>
        <span className="bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded-full text-[10px] font-bold">
          {v.purpose}
        </span>
        <span className={badgeClass(v.status)}>{v.status}</span>
        <span className="text-[10px] text-gray-400 ml-auto">Expected: {v.expectedDate}</span>
      </div>

      {showResident ? (
        <div className="text-xs text-gray-500 leading-relaxed">
          Registered by <strong className="text-gray-600">{v.residentName}</strong>
          <span className="inline-block bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full text-[11px] font-semibold ml-2">
            Flat {v.flat}
          </span>
          {" · "} Registered on {v.registeredOn}
        </div>
      ) : (
        <div className="text-xs text-gray-500">Registered on {v.registeredOn}</div>
      )}

      <div className="flex gap-1.5 mt-2 flex-wrap">
        {isAdmin && (
          <>
            <button
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer font-[inherit] bg-green-50 text-green-700 border-green-200 hover:bg-green-100 transition-colors ${v.status === "Arrived" ? "opacity-50 cursor-default" : ""}`}
              onClick={() => v.status !== "Arrived" && onStatus(v.id, "Arrived")}
            >✅ Mark Arrived</button>
            <button
              className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer font-[inherit] bg-red-50 text-red-600 border-red-200 hover:bg-red-100 transition-colors ${v.status === "Denied" ? "opacity-50 cursor-default" : ""}`}
              onClick={() => v.status !== "Denied" && onStatus(v.id, "Denied")}
            >🚫 Deny Entry</button>
            {v.status !== "Expected" && (
              <button
                className="px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer font-[inherit] bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100 transition-colors"
                onClick={() => onStatus(v.id, "Expected")}
              >🔄 Reset</button>
            )}
          </>
        )}
        {onDelete && v.status === "Expected" && (
          <button
            className="px-3 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer font-[inherit] bg-red-50 text-red-600 border-red-200 hover:bg-red-100 transition-colors"
            onClick={() => onDelete(v.id)}
          >✗ Cancel</button>
        )}
      </div>
    </div>
  );
}
