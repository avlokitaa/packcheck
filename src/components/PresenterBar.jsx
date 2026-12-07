import React, { useRef } from "react";
import { Sparkles, ShieldCheck, UserCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCT_PRESETS } from "../data/presets";

const SCREEN_SHORTCUTS = [
  { id: "splash", label: "6.1 Splash" },
  { id: "welcome", label: "6.2 Welcome" },
  { id: "login", label: "6.3 Login" },
  { id: "register", label: "6.4 Register" },
  { id: "consent", label: "6.5 Consent" },
  { id: "home", label: "6.6 Home" },
  { id: "scan", label: "6.7 Barcode" },
  { id: "camera", label: "6.8 Camera" },
  { id: "preview", label: "6.9 Preview" },
  { id: "extracting", label: "6.10 OCR" },
  { id: "review", label: "6.11 Review" },
  { id: "verifying", label: "6.12 Verify" },
  { id: "result", label: "6.13 Result" },
  { id: "rules", label: "6.14 Rules" },
  { id: "report", label: "6.15 Report" },
  { id: "history", label: "6.16 History" },
  { id: "product", label: "6.17 Product" },
  { id: "profile", label: "6.18 Profile" },
  { id: "alerts", label: "6.19 Alerts" }
];

export function PresenterBar({
  activePresetId,
  onSelectPreset,
  role,
  onToggleRole,
  activeScreen,
  onNavigate
}) {
  const scrollRef = useRef(null);

  const scrollByAmount = (delta) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: delta, behavior: "smooth" });
    }
  };

  const handleWheel = (e) => {
    if (scrollRef.current && e.deltaY !== 0) {
      e.preventDefault();
      scrollRef.current.scrollLeft += e.deltaY;
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto mb-3 bg-[#262521] text-stone-100 rounded-2xl p-3 border border-stone-700 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-stone-700">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-[#C8F135] text-[#141413] text-xs font-bold px-2.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> PackCheck Demo Controls
          </span>
          <select
            value={activePresetId}
            onChange={(e) => onSelectPreset(e.target.value)}
            className="bg-stone-800 border border-stone-600 text-xs rounded-lg px-2.5 py-1.5 text-white focus:outline-none"
          >
            {Object.values(PRODUCT_PRESETS).map((p) => (
              <option key={p.id} value={p.id}>
                Preset: {p.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5 bg-stone-800 p-1 rounded-lg border border-stone-700">
          <button
            onClick={() => onToggleRole("Consumer")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition ${
              role === "Consumer" ? "bg-[#C8F135] text-[#141413]" : "text-stone-300"
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" /> Consumer
          </button>
          <button
            onClick={() => onToggleRole("Inspector")}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold transition ${
              role === "Inspector" ? "bg-[#C8F135] text-[#141413]" : "text-stone-300"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" /> Inspector Queue
          </button>
        </div>
      </div>

      {/* Scrollable Screen Jump Strip with Arrow Buttons + Mouse-Wheel Support */}
      <div className="flex items-center gap-1.5 pt-2">
        <button
          onClick={() => scrollByAmount(-240)}
          aria-label="Scroll left"
          className="p-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 shrink-0"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          ref={scrollRef}
          onWheel={handleWheel}
          className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-thin"
          style={{ scrollbarWidth: "thin", scrollbarColor: "#57534e #262521" }}
        >
          {SCREEN_SHORTCUTS.map((s) => (
            <button
              key={s.id}
              onClick={() => onNavigate(s.id)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap transition shrink-0 ${
                activeScreen === s.id
                  ? "bg-[#C8F135] text-[#141413] font-bold"
                  : "bg-stone-800 text-stone-300 hover:bg-stone-700"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => scrollByAmount(240)}
          aria-label="Scroll right"
          className="p-1 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 shrink-0"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}