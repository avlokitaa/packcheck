import React, { useEffect, useState } from "react";
import { ChevronLeft, Check, FileText, Edit2, Sparkles } from "lucide-react";

export function ExtractingScreen({ wordCount = 412, onComplete }) {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 550);
    const t2 = setTimeout(() => setStep(3), 1150);
    const t3 = setTimeout(() => onComplete(), 1750);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-8" />
          <span className="text-xs font-bold">Reading label</span>
          <div className="w-8" />
        </div>

        <div className="flex flex-col items-center my-4">
          <div className="w-20 h-20 rounded-full border-4 border-[#141413] border-t-stone-300 flex items-center justify-center bg-white mb-4 animate-pulse">
            <FileText className="w-7 h-7 text-[#141413]" />
          </div>
          <h2 className="text-xl font-extrabold text-[#141413]">Extracting label text</h2>
          <p className="text-xs text-stone-500 mt-1">3 images · Attempt 1 of 3</p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100 text-xs">
          <div className="p-3 flex items-center gap-2.5 text-emerald-700 font-semibold">
            <Check className="w-4 h-4" /> Images uploaded securely
          </div>
          <div className="p-3 flex items-center justify-between text-emerald-700 font-semibold">
            <span className="flex items-center gap-2.5">
              <Check className="w-4 h-4" /> Text recognised (OCR)
            </span>
            <span className="text-stone-400 font-normal">{wordCount} words</span>
          </div>
          <div className="p-3 flex items-center gap-2.5 font-semibold text-[#141413]">
            {step >= 2 ? <Check className="w-4 h-4 text-emerald-700" /> : <span className="w-4 h-4 rounded-full border-2 border-[#141413] border-t-transparent animate-spin" />}
            Identifying declarations...
          </div>
          <div className="p-3 flex items-center gap-2.5 text-stone-500">
            {step >= 3 ? <Check className="w-4 h-4 text-emerald-700" /> : <span>–</span>}
            Linking evidence to each field
          </div>
        </div>

        <div className="mt-3 bg-white border border-stone-200 rounded-2xl p-3">
          <div className="text-[10px] font-bold text-stone-400 uppercase mb-2">FOUND SO FAR</div>
          <div className="flex flex-wrap gap-1.5">
            {["Net quantity", "MRP", "Manufacturer", "Mfd date"].map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded-full bg-[#F8F5EE] border border-stone-200 text-[11px] font-semibold">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#EFECE4] rounded-xl p-2.5 text-[11px] text-stone-600">
        If the service does not respond within 60 seconds PackCheck retries automatically (up to 3 attempts).
      </div>
    </div>
  );
}

export function ReviewDetailsScreen({
  declarations,
  onUpdateField,
  onAutoFixAll,
  onBack,
  onConfirm
}) {
  const [editingKey, setEditingKey] = useState(null);

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div className="overflow-y-auto no-scrollbar pr-0.5">
        <div className="flex items-center justify-between mb-2">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold">Review details</span>
          <button
            onClick={onAutoFixAll}
            title="Auto-fix formats for demo"
            className="text-[10px] font-bold bg-white border border-stone-300 px-2 py-1 rounded-full flex items-center gap-1 hover:bg-[#C8F135]"
          >
            <Sparkles className="w-3 h-3" /> Auto-fix
          </button>
        </div>

        <h2 className="text-xl font-extrabold text-[#141413]">Check what we read</h2>
        <p className="text-[11px] text-stone-500 mt-0.5 mb-3">
          Tap a field to correct it. Corrected values are marked in the report.
        </p>

        <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100 overflow-hidden">
          {declarations.map((item) => {
            const isLowConf = item.confidence < 75;
            const isEditing = editingKey === item.key;

            return (
              <div
                key={item.key}
                onClick={() => setEditingKey(item.key)}
                className={`p-3 cursor-pointer transition ${
                  isLowConf ? "bg-amber-50/90" : "hover:bg-stone-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-wide text-stone-500 uppercase">
                    {item.label}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isLowConf
                        ? "bg-amber-200/80 text-amber-900"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {item.confidence}%
                  </span>
                </div>

                {isEditing ? (
                  <input
                    autoFocus
                    value={item.value}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => onUpdateField(item.key, e.target.value)}
                    onBlur={() => setEditingKey(null)}
                    onKeyDown={(e) => e.key === "Enter" && setEditingKey(null)}
                    className="w-full mt-1 bg-white border border-[#141413] rounded-lg px-2 py-1 text-xs font-semibold"
                  />
                ) : (
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <span className="text-xs font-bold text-[#141413]">
                      {item.value || <em className="text-rose-600">(Missing — tap to add)</em>}
                    </span>
                    <Edit2 className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  </div>
                )}

                {isLowConf && (
                  <div className="text-[10px] font-semibold text-amber-800 mt-1">
                    Low confidence — please check
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <button
        onClick={onConfirm}
        className="w-full mt-3 py-3.5 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-sm text-[#141413] shrink-0"
      >
        Confirm & verify
      </button>
    </div>
  );
}

export function VerifyingScreen({ evaluation, onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => onComplete(), 1100);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div>
        <div className="text-center text-xs font-bold mb-4">Verifying</div>

        <div className="flex flex-col items-center my-4">
          <div className="w-24 h-24 rounded-full border-8 border-[#C8F135] flex flex-col items-center justify-center bg-white shadow-sm mb-4">
            <span className="text-xl font-black text-[#141413]">
              {Math.round((evaluation.counts.passed / evaluation.counts.total) * 100)}%
            </span>
            <span className="text-[10px] text-stone-500">
              {evaluation.counts.passed} of {evaluation.counts.total} checks
            </span>
          </div>
          <h2 className="text-xl font-extrabold text-[#141413]">Checking declarations</h2>
          <p className="text-xs text-stone-500 text-center mt-1">
            Against the Legal Metrology (Packaged Commodities) Rules, 2011
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100 text-xs mt-4">
          <div className="p-3.5 flex items-start gap-2.5">
            <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#141413]">Applicability determined</div>
              <div className="text-[11px] text-stone-500">Rule 3 and Rule 26 exemptions do not apply</div>
            </div>
          </div>
          <div className="p-3.5 flex items-start gap-2.5">
            <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#141413]">Mandatory declarations present</div>
              <div className="text-[11px] text-stone-500">Rule 6(1) and 6(2)</div>
            </div>
          </div>
          <div className="p-3.5 flex items-start gap-2.5">
            <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-[#141413]">Validating values and formats</div>
              <div className="text-[11px] text-stone-500">MRP wording · unit sale price units</div>
            </div>
          </div>
        </div>
      </div>
      <div />
    </div>
  );
}