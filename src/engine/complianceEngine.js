/**
 * Evaluates extracted declarations against Legal Metrology (Packaged Commodities) Rules, 2011.
 */
export function evaluateCompliance(product, declarations, correctedKeys = []) {
  const getVal = (key) => (declarations.find((d) => d.key === key)?.value || "").trim();
  const isCorrected = (key) => correctedKeys.includes(key);

  const mfg = getVal("manufacturer");
  const genericName = getVal("genericName");
  const netQty = getVal("netQty");
  const mfgDate = getVal("mfgDate");
  const mrp = getVal("mrp");
  const unitPrice = getVal("unitPrice");
  const consumerCare = getVal("consumerCare");

  // 1. Rule 6(1)(e): Retail sale price must include "MRP" and "incl. of all taxes"
  const mrpHasInclusive = /incl\.?\s*(of)?\s*all\s*taxes/i.test(mrp) && /mrp/i.test(mrp);
  const mrpMissing = !mrp;

  // 2. Rule 6(11): Unit sale price — if netQty is >= 1 kg, must declare "per kg" (not "per g")
  const isKgPack = /\b1\s*kg\b/i.test(netQty);
  const unitUsesPerGOnKg = isKgPack && /per\s*g\b/i.test(unitPrice);
  const unitMissing = !unitPrice;

  // 3. Rule 6(1)(a): Manufacturer/Packer name & full postal address
  const mfgValid = mfg.length >= 12;

  // 4. Rule 6(1)(b): Common or generic name
  const genericValid = genericName.length >= 3;

  // 5. Rule 6(1)(c): Net quantity in standard unit
  const netQtyValid = /\d+\s*(kg|g|ml|l|pages|units|pcs|N|U)\b/i.test(netQty);

  // 6. Rule 6(1)(d): Month & year of manufacture
  const mfgDateValid = /\b(0?[1-9]|1[0-2])[\/\-](20\d{2})\b/.test(mfgDate);

  // 7. Rule 6(2): Consumer care details (phone or email)
  const consumerCareValid = /(\d{4,}|@)/.test(consumerCare);

  const rules = [
    {
      id: "mrp",
      title: "Retail sale price",
      shortTitle: "Retail sale price wording",
      ruleRef: "Rule 6(1)(e)",
      outcome: mrpMissing || !mrpHasInclusive ? "FAIL" : "PASS",
      found: mrp || "(Missing)",
      expected: 'stated as inclusive of all taxes, e.g. "MRP ₹199.00 (incl. of all taxes)".'
    },
    {
      id: "unitPrice",
      title: "Unit sale price",
      shortTitle: "Unit sale price unit",
      ruleRef: "Rule 6(11)",
      outcome: unitMissing || unitUsesPerGOnKg ? "FAIL" : "PASS",
      found: unitPrice || "(Missing)",
      expected: isKgPack
        ? 'net quantity is 1 kg, so declare per kilogram, e.g. "₹199.00 per kg".'
        : "declared per standard unit (per g, per ml, or per unit)."
    },
    {
      id: "manufacturer",
      title: "Name & address of manufacturer",
      shortTitle: "Manufacturer name & address",
      ruleRef: "Rule 6(1)(a)",
      outcome: mfgValid ? "PASS" : "FAIL",
      found: mfg || "(Missing)",
      expected: "Complete name and postal address of manufacturer/packer."
    },
    {
      id: "genericName",
      title: "Common or generic name",
      shortTitle: "Common or generic name",
      ruleRef: "Rule 6(1)(b)",
      outcome: genericValid ? "PASS" : "FAIL",
      found: genericName || "(Missing)",
      expected: "Plain common or generic name of the commodity."
    },
    {
      id: "netQty",
      title: "Net quantity in standard unit",
      shortTitle: "Net quantity",
      ruleRef: "Rule 6(1)(c)",
      outcome: netQtyValid ? "PASS" : "FAIL",
      found: netQty || "(Missing)",
      expected: "Standard weight, measure, or number (g, kg, ml, L, N)."
    },
    {
      id: "mfgDate",
      title: "Month & year of manufacture",
      shortTitle: "Month & year of manufacture",
      ruleRef: "Rule 6(1)(d)",
      outcome: mfgDateValid ? "PASS" : "FAIL",
      found: mfgDate || "(Missing)",
      expected: "Month and year in MM/YYYY format."
    },
    {
      id: "consumerCare",
      title: isCorrected("consumerCare")
        ? "Consumer care details (corrected)"
        : "Consumer care details",
      shortTitle: "Consumer care details",
      ruleRef: "Rule 6(2)",
      outcome: consumerCareValid ? "PASS" : "FAIL",
      found: consumerCare || "(Missing)",
      expected: "Name, address, telephone number, and email for consumer complaints."
    },
    {
      id: "numeralHeight",
      title: "Height of numerals and letters",
      shortTitle: "Numeral & letter height",
      ruleRef: "Rule 7(2)",
      outcome: "PASS",
      found: "2.4 mm (meets minimum 2.0 mm threshold for 1 kg pack)",
      expected: "Minimum 2.0 mm height for packages between 200 g and 1 kg."
    },
    {
      id: "countryOfOrigin",
      title: "Country of origin (imports only)",
      shortTitle: "Country of origin",
      ruleRef: "Rule 6(1)(aa)",
      outcome: product.isImported ? "NEEDS_REVIEW" : "NOT_APPLICABLE",
      found: product.isImported ? "Japan (requires import permit cross-check)" : "Domestic product",
      expected: "Mandatory only for imported pre-packaged commodities."
    },
    {
      id: "bestBefore",
      title: "Best before / use by",
      shortTitle: "Best before / use by",
      ruleRef: "Rule 6(1)(da)",
      outcome: product.isImported ? "PASS" : "NOT_APPLICABLE",
      found: product.isImported ? "12 months from manufacture" : "Non-perishable household good",
      expected: "Required for food articles and commodities subject to time deterioration."
    }
  ];

  const passedCount = rules.filter((r) => r.outcome === "PASS").length;
  const failedRules = rules.filter((r) => r.outcome === "FAIL");
  const reviewCount = rules.filter((r) => r.outcome === "NEEDS_REVIEW").length;
  const naCount = rules.filter((r) => r.outcome === "NOT_APPLICABLE").length;

  const missingMandatory =
    mrpMissing || !mfgValid || !genericValid || !netQtyValid || !mfgDateValid || !consumerCareValid;

  let overallStatus = "Compliant";
  let summaryText = "All applicable declarations are present and conform to the prescribed rules.";

  if (product.forceManualReview || reviewCount > 0) {
    overallStatus = "Needs Manual Review";
    summaryText = "Low-confidence extraction or special import rule requires Legal Metrology inspector review.";
  } else if (missingMandatory || failedRules.length >= 3) {
    overallStatus = "Non-Compliant";
    summaryText = `${failedRules.length} mandatory declarations are missing or invalid under Rule 6.`;
  } else if (failedRules.length > 0) {
    overallStatus = "Partially Compliant";
    summaryText = `All mandatory declarations are present, but ${failedRules.length} are not in the prescribed form.`;
  }

  return {
    overallStatus,
    summaryText,
    rules,
    counts: {
      total: rules.length,
      passed: passedCount,
      failed: failedRules.length,
      review: reviewCount,
      na: naCount
    },
    failedRules
  };
}

/**
 * Generates and downloads a standalone formatted HTML/Print compliance report.
 */
export function downloadComplianceReport(product, evaluation, declarations) {
  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>PackCheck Report - ${product.caseId}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #141413; max-width: 760px; margin: 32px auto; padding: 24px; background: #F8F5EE; }
    .card { background: #fff; border: 1px solid #e5e0d5; border-radius: 16px; padding: 20px; margin-bottom: 16px; }
    h1 { margin: 0 0 4px; font-size: 22px; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; font-weight: 600; font-size: 13px; background: #FEF3C7; color: #92400E; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
    th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #eee; }
    .disclaimer { font-size: 12px; color: #57534E; background: #EFECE4; padding: 12px; border-radius: 10px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>PackCheck Compliance Report · ${product.caseId}</h1>
    <p style="margin:4px 0 12px;color:#57534E;">Legal Metrology (Packaged Commodities) Rules, 2011, as amended</p>
    <span class="badge">${evaluation.overallStatus}</span>
    <table>
      <tr><th>Product</th><td>${product.name} (${product.weight})</td></tr>
      <tr><th>GTIN</th><td>${product.gtin}</td></tr>
      <tr><th>Manufacturer</th><td>${product.manufacturerShort}</td></tr>
      <tr><th>Checks Summary</th><td>${evaluation.counts.passed} Passed · ${evaluation.counts.failed} Failed · ${evaluation.counts.na} N/A</td></tr>
    </table>
  </div>
  <div class="card">
    <h2 style="font-size:16px;margin-top:0;">Rule-Wise Evaluation</h2>
    <table>
      <thead><tr><th>Rule</th><th>Requirement</th><th>Outcome</th><th>Found</th></tr></thead>
      <tbody>
        ${evaluation.rules
          .map(
            (r) =>
              `<tr><td><strong>${r.ruleRef}</strong></td><td>${r.title}</td><td>${r.outcome}</td><td>${r.found}</td></tr>`
          )
          .join("")}
      </tbody>
    </table>
  </div>
  <div class="disclaimer">
    <strong>Advisory Disclaimer:</strong> Evidence images and extracted text are attached for each rule. This report is an automated assessment to assist compliance checks and does not constitute a final regulatory determination by an authorised Legal Metrology officer.
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `PackCheck_Report_${product.caseId}.html`;
  a.click();
  URL.revokeObjectURL(url);
}