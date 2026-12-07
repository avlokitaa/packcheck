import React, { useState } from "react";
import { Search, ChevronRight, ChevronLeft, Image as ImageIcon, ScanBarcode, LogOut, CheckCircle2 } from "lucide-react";
import { StatusBadge } from "../StatusBadge";

export function HistoryScreen({ history, onSelectItem }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = history.filter((item) => {
    const matchesSearch =
      item.productName.toLowerCase().includes(query.toLowerCase()) ||
      item.caseId.toLowerCase().includes(query.toLowerCase());
    if (!matchesSearch) return false;
    if (statusFilter === "Compliant") return item.status === "Compliant";
    if (statusFilter === "Partial") return item.status === "Partially Compliant";
    if (statusFilter === "Non-compliant") return item.status === "Non-Compliant";
    return true;
  });

  return (
    <div className="p-5 bg-[#F8F5EE] min-h-full">
      <h1 className="text-2xl font-extrabold text-[#141413] mb-3">History</h1>

      <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-full px-3.5 py-2 mb-3">
        <Search className="w-4 h-4 text-stone-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products or case ID"
          className="w-full text-xs focus:outline-none"
        />
      </div>

      <div className="flex gap-1.5 mb-3 overflow-x-auto no-scrollbar">
        {["All", "Compliant", "Partial", "Non-compliant"].map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusFilter(tab)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
              statusFilter === tab
                ? "bg-[#141413] text-white"
                : "bg-white border border-stone-200 text-stone-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100">
        {filtered.map((item) => (
          <button
            key={item.caseId}
            onClick={() => onSelectItem(item)}
            className="w-full p-3 flex items-center justify-between text-left hover:bg-stone-50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EFECE4] flex items-center justify-center text-stone-500 shrink-0">
                <ImageIcon className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#141413]">{item.productName}</div>
                <div className="text-[11px] text-stone-400 my-0.5">{item.date}</div>
                <StatusBadge status={item.status} />
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-stone-400 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProductDetailsScreen({ product, evaluation, onBack, onVerifyAgain, onOpenReport }) {
  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div className="overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold">Product</span>
          <div className="w-8" />
        </div>

        <div className="bg-[#EFECE4] rounded-2xl p-3.5 flex items-center gap-3.5">
          <div className="w-14 h-16 bg-blue-500 rounded-xl border border-[#141413] flex items-center justify-center shrink-0">
            <span className="w-4 h-4 rounded-full bg-[#C8F135]" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-[#141413] leading-tight">{product.name}</h2>
            <p className="text-[11px] text-stone-500 my-1">Laundry care · {product.weight}</p>
            <StatusBadge status={evaluation.overallStatus} />
          </div>
        </div>

        <h3 className="text-xs font-extrabold text-[#141413] mt-4 mb-2">Product information</h3>
        <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100 px-3.5 text-xs">
          <div className="py-2.5 flex justify-between">
            <span className="text-stone-400">Brand</span>
            <span className="font-bold">{product.name.split(" ")[0]}</span>
          </div>
          <div className="py-2.5 flex justify-between">
            <span className="text-stone-400">GTIN (EAN-13)</span>
            <span className="font-mono font-bold">{product.gtin}</span>
          </div>
          <div className="py-2.5 flex justify-between">
            <span className="text-stone-400">Category</span>
            <span className="font-bold">{product.category}</span>
          </div>
          <div className="py-2.5 flex justify-between">
            <span className="text-stone-400">Manufacturer</span>
            <span className="font-bold text-right">{product.manufacturerShort}</span>
          </div>
          <div className="py-2.5 flex justify-between">
            <span className="text-stone-400">Origin</span>
            <span className="font-bold">{product.isImported ? "Imported" : "Made in India"}</span>
          </div>
        </div>

        <h3 className="text-xs font-extrabold text-[#141413] mt-4 mb-2">Your verifications</h3>
        <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100">
          <button onClick={onOpenReport} className="w-full p-3 flex items-center justify-between text-left">
            <div>
              <div className="text-xs font-bold">{product.caseId}</div>
              <div className="text-[11px] text-stone-400">22 Nov 2026</div>
            </div>
            <StatusBadge status={evaluation.overallStatus} />
          </button>
          <div className="p-3 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold">PC-2609-0017</div>
              <div className="text-[11px] text-stone-400">14 Sep 2026</div>
            </div>
            <StatusBadge status="Non-Compliant" />
          </div>
        </div>
      </div>

      <button
        onClick={onVerifyAgain}
        className="w-full mt-3 py-3.5 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-sm text-[#141413] flex items-center justify-center gap-2"
      >
        <ScanBarcode className="w-4 h-4" /> Verify again
      </button>
    </div>
  );
}

export function ProfileScreen({ user, role, historyCount = 6, onLogout }) {
  const [lang, setLang] = useState("English");
  const fullName = user?.fullName || "User";
  const email = user?.email || "user@packcheck.in";
  const initials = fullName
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="p-5 bg-[#F8F5EE] min-h-full">
      <h1 className="text-2xl font-extrabold text-[#141413] mb-4">Profile</h1>

      <div className="bg-white border border-stone-200 rounded-2xl p-4 flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-full bg-[#C8F135] border border-[#141413] flex items-center justify-center font-extrabold text-sm">
          {initials}
        </div>
        <div>
          <div className="text-sm font-extrabold text-[#141413]">{fullName}</div>
          <div className="text-xs text-stone-500">{email}</div>
          <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#EFECE4] text-[10px] font-bold">
            {role}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 mt-3">
        <div className="bg-white border border-stone-200 rounded-2xl p-3.5">
          <div className="text-xl font-extrabold">{18 + historyCount}</div>
          <div className="text-[11px] text-stone-500">Verifications</div>
        </div>
        <div className="bg-white border border-stone-200 rounded-2xl p-3.5">
          <div className="text-xl font-extrabold">3</div>
          <div className="text-[11px] text-stone-500">Issues reported</div>
        </div>
      </div>

      <div className="mt-4 bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100 text-xs font-semibold">
        <button
          onClick={() => setLang((l) => (l === "English" ? "हिन्दी (Hindi)" : "English"))}
          className="w-full p-3.5 flex items-center justify-between text-left"
        >
          <span>Language (Rule 9(4))</span>
          <span className="text-stone-500 flex items-center gap-1">
            {lang} <ChevronRight className="w-4 h-4" />
          </span>
        </button>
        {[
          { label: "Notifications", val: "Enabled" },
          { label: "Privacy & consent", val: "DPDP 2023" },
          { label: "Stored label images", val: "68" },
          { label: "Help & feedback", val: "" }
        ].map((row) => (
          <div key={row.label} className="p-3.5 flex items-center justify-between">
            <span>{row.label}</span>
            <span className="text-stone-400 flex items-center gap-1">
              {row.val} <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={onLogout}
        className="w-full mt-4 py-3 rounded-full bg-white border border-rose-200 text-rose-600 font-bold text-xs flex items-center justify-center gap-1.5"
      >
        <LogOut className="w-3.5 h-3.5" /> Log out
      </button>
    </div>
  );
}

export function AlertsScreen({ alerts, onMarkAllRead, role, onApproveManualCase }) {
  const [tab, setTab] = useState("All");
  const [inspectorApproved, setInspectorApproved] = useState(false);

  const visibleAlerts = alerts.filter((a) => {
    if (tab === "Unread") return a.unread;
    if (tab === "Reports") return a.type === "report";
    return true;
  });

  return (
    <div className="p-5 bg-[#F8F5EE] min-h-full">
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-extrabold text-[#141413]">Alerts</h1>
        <button onClick={onMarkAllRead} className="text-xs font-bold text-stone-600">
          Mark all read
        </button>
      </div>

      <div className="flex gap-1.5 mb-3">
        {["All", "Unread", "Reports"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
              tab === t ? "bg-[#141413] text-white" : "bg-white border border-stone-200 text-stone-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {role === "Inspector" && (
        <div className="mb-3 bg-blue-50 border border-blue-200 rounded-2xl p-3.5">
          <div className="text-xs font-extrabold text-blue-950">
            Flagged Case: PC-2611-0055 (Imported Matcha)
          </div>
          <p className="text-[11px] text-blue-800 mt-1">
            FR-24 Manual Review: Verify Country of Origin & FSSAI import declaration.
          </p>
          {inspectorApproved ? (
            <div className="mt-2 text-xs font-bold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Decision recorded: Approved as Compliant
            </div>
          ) : (
            <button
              onClick={() => {
                setInspectorApproved(true);
                onApproveManualCase();
              }}
              className="mt-2.5 px-3.5 py-1.5 rounded-full bg-[#141413] text-[#C8F135] text-xs font-bold"
            >
              Approve & Finalise Decision
            </button>
          )}
        </div>
      )}

      <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100">
        {visibleAlerts.map((alert) => (
          <div key={alert.id} className="p-3.5 flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#EFECE4] flex items-center justify-center text-xs font-bold shrink-0">
              •
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#141413]">{alert.title}</span>
                <span className="text-[10px] text-stone-400 flex items-center gap-1">
                  {alert.time}
                  {alert.unread && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
                </span>
              </div>
              <p className="text-[11px] text-stone-600 mt-1 leading-snug">{alert.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}