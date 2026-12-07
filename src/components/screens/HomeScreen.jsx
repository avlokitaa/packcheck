import React, { useRef } from "react";
import { Bell, ScanBarcode, Camera, Image as ImageIcon, ChevronRight, ShieldAlert } from "lucide-react";
import { StatusBadge } from "../StatusBadge";

export function HomeScreen({
  userName,
  role,
  history,
  unreadAlerts,
  onStartScan,
  onStartCamera,
  onUploadImage,
  onOpenHistory,
  onOpenAlerts,
  onSelectHistoryItem,
  onOpenInspectorQueue
}) {
  const fileRef = useRef(null);

  const compliantCount = history.filter((h) => h.status === "Compliant").length;
  const issueCount = history.filter((h) => h.status !== "Compliant").length;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onUploadImage(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-5 bg-[#F8F5EE] min-h-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-stone-500">Good morning</p>
          <h1 className="text-2xl font-extrabold text-[#141413]">Hi, {userName}</h1>
        </div>
        <button
          onClick={onOpenAlerts}
          className="relative w-10 h-10 rounded-full bg-white border border-stone-200 flex items-center justify-center"
        >
          <Bell className="w-4 h-4 text-[#141413]" />
          {unreadAlerts > 0 && (
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-rose-500" />
          )}
        </button>
      </div>

      {role === "Inspector" && (
        <button
          onClick={onOpenInspectorQueue}
          className="w-full mb-3 bg-blue-50 border border-blue-200 rounded-2xl p-3 flex items-center justify-between text-left"
        >
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-5 h-5 text-blue-700" />
            <div>
              <div className="text-xs font-bold text-blue-900">Inspector Review Queue</div>
              <div className="text-[11px] text-blue-700">1 flagged case awaiting regulatory decision</div>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-blue-700" />
        </button>
      )}

      {/* Primary Lime Verification Card */}
      <div className="bg-[#C8F135] border border-[#141413] rounded-3xl p-4 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-[#141413]">Verify a product</h2>
            <p className="text-xs text-stone-800 mt-1 leading-relaxed">
              Scan the barcode and photograph the label panels.
            </p>
          </div>
          <button
            onClick={onStartScan}
            className="w-11 h-11 rounded-full bg-[#141413] text-[#C8F135] flex items-center justify-center shrink-0"
          >
            <ScanBarcode className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4">
          <button
            onClick={onStartScan}
            className="bg-white border border-[#141413]/20 rounded-full py-2 px-2 text-[11px] font-bold text-[#141413] flex items-center justify-center gap-1 hover:bg-stone-50"
          >
            <ScanBarcode className="w-3.5 h-3.5" /> Barcode
          </button>
          <button
            onClick={onStartCamera}
            className="bg-white border border-[#141413]/20 rounded-full py-2 px-2 text-[11px] font-bold text-[#141413] flex items-center justify-center gap-1 hover:bg-stone-50"
          >
            <Camera className="w-3.5 h-3.5" /> Camera
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="bg-white border border-[#141413]/20 rounded-full py-2 px-2 text-[11px] font-bold text-[#141413] flex items-center justify-center gap-1 hover:bg-stone-50"
          >
            <ImageIcon className="w-3.5 h-3.5" /> Gallery
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-2.5 mt-4">
        <div className="bg-white border border-stone-200 rounded-2xl p-3">
          <div className="text-xl font-extrabold text-[#141413]">{18 + history.length}</div>
          <div className="text-[11px] text-stone-500">Scans</div>
        </div>
        <div className="bg-white border border-stone-200 rounded-2xl p-3">
          <div className="text-xl font-extrabold text-emerald-700">{12 + compliantCount}</div>
          <div className="text-[11px] text-stone-500">Compliant</div>
        </div>
        <div className="bg-white border border-stone-200 rounded-2xl p-3">
          <div className="text-xl font-extrabold text-rose-600">{6 + issueCount}</div>
          <div className="text-[11px] text-stone-500">With issues</div>
        </div>
      </div>

      {/* Recent Scans */}
      <div className="mt-5">
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-sm font-extrabold text-[#141413]">Recent scans</h3>
          <button onClick={onOpenHistory} className="text-xs font-semibold text-stone-600">
            See all
          </button>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100">
          {history.slice(0, 3).map((item) => (
            <button
              key={item.caseId}
              onClick={() => onSelectHistoryItem(item)}
              className="w-full p-3 flex items-center justify-between text-left hover:bg-stone-50 transition"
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
    </div>
  );
}