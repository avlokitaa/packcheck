import React, { useState } from "react";
import { ChevronLeft, Share2, ChevronRight, X, Check, Flag, Download, AlertTriangle, Eye } from "lucide-react";
import { StatusBadge } from "../StatusBadge";
import { downloadComplianceReport } from "../../engine/complianceEngine";

export function ResultScreen({ product, evaluation, onBack, onViewRules, onOpenReport }) {
  const { overallStatus, summaryText, counts, failedRules } = evaluation;

  const cardBg =
    overallStatus === "Compliant"
      ? "bg-emerald-50 border-emerald-200"
      : overallStatus === "Non-Compliant"
      ? "bg-rose-50 border-rose-200"
      : overallStatus === "Needs Manual Review"
      ? "bg-blue-50 border-blue-200"
      : "bg-amber-50 border-amber-200";

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div className="overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold">Result</span>
          <button onClick={onOpenReport} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Overall Assessment Banner */}
        <div className={`border rounded-2xl p-4 ${cardBg}`}>
          <div className="text-[10px] font-bold tracking-wider uppercase text-stone-600">
            OVERALL ASSESSMENT
          </div>
          <div className="flex items-center gap-2 mt-1">
            {overallStatus === "Compliant" && <Check className="w-5 h-5 text-emerald-700" />}
            {overallStatus === "Non-Compliant" && <X className="w-5 h-5 text-rose-700" />}
            {overallStatus === "Needs Manual Review" && <Eye className="w-5 h-5 text-blue-700" />}
            {overallStatus === "Partially Compliant" && <AlertTriangle className="w-5 h-5 text-amber-700" />}
            <span className="text-xl font-extrabold text-[#141413]">{overallStatus}</span>
          </div>
          <p className="text-xs text-stone-700 mt-1.5 leading-relaxed">{summaryText}</p>
        </div>

        {/* 4-Box Metric Grid */}
        <div className="grid grid-cols-4 gap-2 mt-3">
          <div className="bg-white border border-stone-200 rounded-xl p-2.5 text-center">
            <div className="text-base font-extrabold text-emerald-700">{counts.passed}</div>
            <div className="text-[10px] text-stone-500">Passed</div>
          </div>
          <div className="bg-white border border-stone-200 rounded-xl p-2.5 text-center">
            <div className="text-base font-extrabold text-rose-600">{counts.failed}</div>
            <div className="text-[10px] text-stone-500">Failed</div>
          </div>
          <div className="bg-white border border-stone-200 rounded-xl p-2.5 text-center">
            <div className="text-base font-extrabold text-blue-600">{counts.review}</div>
            <div className="text-[10px] text-stone-500">Review</div>
          </div>
          <div className="bg-white border border-stone-200 rounded-xl p-2.5 text-center">
            <div className="text-base font-extrabold text-stone-600">{counts.na}</div>
            <div className="text-[10px] text-stone-500">N/A</div>
          </div>
        </div>

        {/* Product Summary Chip */}
        <div className="mt-3 bg-white border border-stone-200 rounded-2xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-500 border border-[#141413] flex items-center justify-center shrink-0">
            <span className="w-3 h-3 rounded-full bg-[#C8F135]" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#141413]">
              {product.name} · {product.weight}
            </div>
            <div className="text-[11px] text-stone-400">Case {product.caseId} · 22 Nov 2026</div>
          </div>
        </div>

        {/* Needs Attention List */}
        {failedRules.length > 0 && (
          <div className="mt-4">
            <h3 className="text-xs font-extrabold text-[#141413] mb-2">Needs attention</h3>
            <div className="bg-white border border-stone-200 rounded-2xl divide-y divide-stone-100">
              {failedRules.map((rule) => (
                <button
                  key={rule.id}
                  onClick={onViewRules}
                  className="w-full p-3 flex items-center justify-between text-left hover:bg-stone-50"
                >
                  <div className="flex items-center gap-2.5">
                    <X className="w-4 h-4 text-rose-600 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-[#141413]">{rule.shortTitle}</div>
                      <div className="text-[11px] text-stone-400">{rule.ruleRef}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-400" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-3">
        <button
          onClick={onViewRules}
          className="w-full py-3.5 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-sm text-[#141413]"
        >
          View rule-wise details
        </button>
        <p className="text-[10px] text-stone-500 mt-2 leading-snug">
          Automated assessment to assist compliance checks. Final determination rests with the authorised Legal Metrology officer.
        </p>
      </div>
    </div>
  );
}

export function RuleDetailsScreen({ evaluation, onBack, onOpenReport }) {
  const [filter, setFilter] = useState("ALL");

  const filteredRules = evaluation.rules.filter((r) => {
    if (filter === "FAILED") return r.outcome === "FAIL";
    if (filter === "PASSED") return r.outcome === "PASS";
    if (filter === "NA") return r.outcome === "NOT_APPLICABLE";
    return true;
  });

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div className="overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold">Rule-wise details</span>
          <button onClick={onOpenReport} className="text-[11px] font-bold underline">
            Report
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-1.5 mb-3 overflow-x-auto no-scrollbar">
          {[
            { id: "ALL", label: `All ${evaluation.counts.total}` },
            { id: "FAILED", label: `Failed ${evaluation.counts.failed}` },
            { id: "PASSED", label: `Passed ${evaluation.counts.passed}` },
            { id: "NA", label: `N/A ${evaluation.counts.na}` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                filter === tab.id
                  ? "bg-[#141413] text-white"
                  : "bg-white border border-stone-200 text-stone-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {filteredRules.map((rule) => {
            const isFail = rule.outcome === "FAIL";
            return (
              <div
                key={rule.id}
                className={`rounded-2xl p-3 border ${
                  isFail ? "bg-rose-50/60 border-rose-200" : "bg-white border-stone-200"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#141413]">{rule.title}</div>
                    <div className="text-[11px] text-stone-400">{rule.ruleRef}</div>
                  </div>
                  <StatusBadge status={rule.outcome} />
                </div>

                {isFail && (
                  <div className="mt-2.5 pt-2.5 border-t border-rose-200/70 flex items-start gap-2.5">
                    <div className="border-2 border-rose-500 bg-white rounded-lg px-2 py-1.5 text-[10px] font-black text-[#141413] shrink-0">
                      {rule.found.slice(0, 14)}
                    </div>
                    <div className="text-[11px] text-stone-700 leading-snug">
                      <strong>Found:</strong> “{rule.found}”. <strong>Expected:</strong> {rule.expected}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ComplianceReportScreen({ product, evaluation, declarations, onBack, onReportIssue }) {
  const [disputeSent, setDisputeSent] = useState(false);

  const handleDispute = () => {
    setDisputeSent(true);
    onReportIssue();
  };

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div className="overflow-y-auto no-scrollbar">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold">Compliance report</span>
          <button
            onClick={() => downloadComplianceReport(product, evaluation, declarations)}
            className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white border border-stone-200 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-extrabold text-[#141413]">PackCheck Report</span>
            <span className="text-[11px] font-mono text-stone-400">{product.caseId}</span>
          </div>
          <StatusBadge status={evaluation.overallStatus} />

          <div className="mt-3 divide-y divide-stone-100 text-xs">
            <div className="py-2 flex justify-between">
              <span className="text-stone-400">Product</span>
              <span className="font-bold text-[#141413]">{product.name}</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-stone-400">Net quantity</span>
              <span className="font-bold text-[#141413]">{product.weight}</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-stone-400">GTIN</span>
              <span className="font-mono font-bold text-[#141413]">{product.gtin}</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-stone-400">Manufacturer</span>
              <span className="font-bold text-[#141413] text-right">{product.manufacturerShort}</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-stone-400">Verified on</span>
              <span className="font-bold text-[#141413]">22 Nov 2026, 10:46</span>
            </div>
            <div className="py-2 flex justify-between">
              <span className="text-stone-400">Rule set</span>
              <span className="font-bold text-[#141413]">LM (PC) Rules, 2011, as amended</span>
            </div>
          </div>
        </div>

        {/* Summary Bar Card */}
        <div className="mt-3 bg-white border border-stone-200 rounded-2xl p-4">
          <div className="text-[10px] font-bold uppercase text-stone-400 mb-2">SUMMARY OF CHECKS</div>
          <div className="space-y-2 text-xs">
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Passed</span>
                <span>{evaluation.counts.passed}</span>
              </div>
              <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-600"
                  style={{ width: `${(evaluation.counts.passed / evaluation.counts.total) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span>Failed</span>
                <span>{evaluation.counts.failed}</span>
              </div>
              <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-rose-500"
                  style={{ width: `${(evaluation.counts.failed / evaluation.counts.total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 bg-[#EFECE4] rounded-xl p-3 text-[11px] text-stone-600 leading-relaxed">
          Evidence images and extracted text are attached for each rule. This report is an automated assessment and is not a regulatory determination.
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 mt-3">
        <button
          onClick={handleDispute}
          className="py-3 rounded-full bg-white border border-[#141413] font-bold text-xs text-[#141413] flex items-center justify-center gap-1.5"
        >
          <Flag className="w-3.5 h-3.5" /> {disputeSent ? "Issue Reported ✓" : "Report issue"}
        </button>
        <button
          onClick={() => downloadComplianceReport(product, evaluation, declarations)}
          className="py-3 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-xs text-[#141413] flex items-center justify-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" /> Download PDF
        </button>
      </div>
    </div>
  );
}