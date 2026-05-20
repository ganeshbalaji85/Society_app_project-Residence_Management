/*
 Returns the Tailwind className string for the status badge.
 */
export function badgeClass(status) {
  const map = {
    "Open":        "bg-red-50 text-red-700 border border-red-200",
    "In Progress": "bg-yellow-50 text-yellow-700 border border-yellow-200",
    "Resolved":    "bg-green-50 text-green-700 border border-green-200",
    "Expected":    "bg-blue-50 text-blue-700 border border-blue-200",
    "Arrived":     "bg-green-50 text-green-700 border border-green-200",
    "Denied":      "bg-red-50 text-red-700 border border-red-200",
  };
  return `inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${map[status] || map["Open"]}`;
}
