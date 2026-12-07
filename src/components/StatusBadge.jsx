import React from "react";
import { Check, X, AlertTriangle, Eye } from "lucide-react";

export function StatusBadge({ status, size = "sm" }) {
  const padding = size === "lg" ? "px-3.5 py-1.5 text-xs" : "px-2.5 py-1 text-[11px]";

  if (status === "Compliant" || status === "PASS") {
    return (
      <span className={`inline-flex items-center gap-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold ${padding}`}>
        <Check className="w-3 h-3 stroke-[2.5]" />
        {status === "PASS" ? "Pass" : "Compliant"}
      </span>
    );
  }
  if (status === "Non-Compliant" || status === "FAIL") {
    return (
      <span className={`inline-flex items-center gap-1 rounded-full bg-rose-100 text-rose-700 font-semibold ${padding}`}>
        <X className="w-3 h-3 stroke-[2.5]" />
        {status === "FAIL" ? "Fail" : "Non-Compliant"}
      </span>
    );
  }
  if (status === "Needs Manual Review" || status === "NEEDS_REVIEW") {
    return (
      <span className={`inline-flex items-center gap-1 rounded-full bg-blue-100 text-blue-700 font-semibold ${padding}`}>
        <Eye className="w-3 h-3 stroke-[2.5]" />
        Needs Manual Review
      </span>
    );
  }
  if (status === "NOT_APPLICABLE") {
    return (
      <span className={`inline-flex items-center gap-1 rounded-full bg-stone-200 text-stone-600 font-semibold ${padding}`}>
        – N/A
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-amber-100 text-amber-800 font-semibold ${padding}`}>
      <AlertTriangle className="w-3 h-3 stroke-[2.5]" />
      Partially Compliant
    </span>
  );
}