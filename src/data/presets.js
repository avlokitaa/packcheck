export const PRODUCT_PRESETS = {
  clearwave: {
    id: "clearwave",
    label: "Clearwave 1 kg (Partial)",
    caseId: "PC-2611-0042",
    gtin: "8901234567890",
    name: "Clearwave Detergent Powder",
    weight: "1 kg",
    category: "Household · detergent",
    manufacturerShort: "Clearwave Home Care Pvt. Ltd.",
    isImported: false,
    isExempt: false,
    declarations: [
      {
        key: "manufacturer",
        label: "MANUFACTURER / PACKER",
        value: "Clearwave Home Care Pvt. Ltd., Plot 14, KIADB Industrial Area, Bengaluru 562114",
        confidence: 98,
        ruleRef: "Rule 6(1)(a)"
      },
      {
        key: "genericName",
        label: "COMMON OR GENERIC NAME",
        value: "Detergent Powder",
        confidence: 99,
        ruleRef: "Rule 6(1)(b)"
      },
      {
        key: "netQty",
        label: "NET QUANTITY",
        value: "1 kg",
        confidence: 99,
        ruleRef: "Rule 6(1)(c)"
      },
      {
        key: "mfgDate",
        label: "MONTH & YEAR OF MANUFACTURE",
        value: "08/2026",
        confidence: 95,
        ruleRef: "Rule 6(1)(d)"
      },
      {
        key: "mrp",
        label: "RETAIL SALE PRICE",
        value: "MRP ₹199",
        confidence: 97,
        ruleRef: "Rule 6(1)(e)"
      },
      {
        key: "unitPrice",
        label: "UNIT SALE PRICE",
        value: "₹0.20 per g",
        confidence: 93,
        ruleRef: "Rule 6(11)"
      },
      {
        key: "consumerCare",
        label: "CONSUMER CARE",
        value: "1800 123 4567 · care@clearwave.examp1e",
        confidence: 62,
        ruleRef: "Rule 6(2)"
      }
    ]
  },
  purenest: {
    id: "purenest",
    label: "PureNest 500 ml (Compliant)",
    caseId: "PC-2611-0041",
    gtin: "8904567891234",
    name: "PureNest Dishwash Liquid",
    weight: "500 ml",
    category: "Household · dishwash",
    manufacturerShort: "PureNest Consumer Products Ltd.",
    isImported: false,
    isExempt: false,
    declarations: [
      {
        key: "manufacturer",
        label: "MANUFACTURER / PACKER",
        value: "PureNest Consumer Products Ltd., Peenya Phase II, Bengaluru 560058",
        confidence: 99,
        ruleRef: "Rule 6(1)(a)"
      },
      {
        key: "genericName",
        label: "COMMON OR GENERIC NAME",
        value: "Dishwash Liquid Gel",
        confidence: 99,
        ruleRef: "Rule 6(1)(b)"
      },
      {
        key: "netQty",
        label: "NET QUANTITY",
        value: "500 ml",
        confidence: 98,
        ruleRef: "Rule 6(1)(c)"
      },
      {
        key: "mfgDate",
        label: "MONTH & YEAR OF MANUFACTURE",
        value: "10/2026",
        confidence: 97,
        ruleRef: "Rule 6(1)(d)"
      },
      {
        key: "mrp",
        label: "RETAIL SALE PRICE",
        value: "MRP ₹125.00 (incl. of all taxes)",
        confidence: 98,
        ruleRef: "Rule 6(1)(e)"
      },
      {
        key: "unitPrice",
        label: "UNIT SALE PRICE",
        value: "₹0.25 per ml",
        confidence: 96,
        ruleRef: "Rule 6(11)"
      },
      {
        key: "consumerCare",
        label: "CONSUMER CARE",
        value: "1800 425 9011 · support@purenest.in",
        confidence: 94,
        ruleRef: "Rule 6(2)"
      }
    ]
  },
  kraftline: {
    id: "kraftline",
    label: "Kraftline Notebook (Non-Compliant)",
    caseId: "PC-2611-0019",
    gtin: "8907788990011",
    name: "Kraftline Notebook 172 pages",
    weight: "172 pages",
    category: "Stationery · notebook",
    manufacturerShort: "Kraftline Paper Mills",
    isImported: false,
    isExempt: false,
    declarations: [
      {
        key: "manufacturer",
        label: "MANUFACTURER / PACKER",
        value: "Kraftline Paper Mills, Sivakasi",
        confidence: 92,
        ruleRef: "Rule 6(1)(a)"
      },
      {
        key: "genericName",
        label: "COMMON OR GENERIC NAME",
        value: "Single Line Exercise Notebook",
        confidence: 96,
        ruleRef: "Rule 6(1)(b)"
      },
      {
        key: "netQty",
        label: "NET QUANTITY",
        value: "172 pages",
        confidence: 95,
        ruleRef: "Rule 6(1)(c)"
      },
      {
        key: "mfgDate",
        label: "MONTH & YEAR OF MANUFACTURE",
        value: "",
        confidence: 35,
        ruleRef: "Rule 6(1)(d)"
      },
      {
        key: "mrp",
        label: "RETAIL SALE PRICE",
        value: "Rs 65",
        confidence: 91,
        ruleRef: "Rule 6(1)(e)"
      },
      {
        key: "unitPrice",
        label: "UNIT SALE PRICE",
        value: "₹65.00 per unit",
        confidence: 88,
        ruleRef: "Rule 6(11)"
      },
      {
        key: "consumerCare",
        label: "CONSUMER CARE",
        value: "",
        confidence: 28,
        ruleRef: "Rule 6(2)"
      }
    ]
  },
  importedMatcha: {
    id: "importedMatcha",
    label: "Kyoto Matcha Tin (Manual Review)",
    caseId: "PC-2611-0055",
    gtin: "4901234009812",
    name: "Uji Ceremonial Matcha Tin 100 g",
    weight: "100 g",
    category: "Imported Food · beverage",
    manufacturerShort: "Kyoto Tea Exports Co., Japan",
    isImported: true,
    isExempt: false,
    forceManualReview: true,
    declarations: [
      {
        key: "manufacturer",
        label: "MANUFACTURER / IMPORTER",
        value: "Imported by ZenFoods India Pvt. Ltd., Mumbai 400013",
        confidence: 89,
        ruleRef: "Rule 6(1)(a)"
      },
      {
        key: "genericName",
        label: "COMMON OR GENERIC NAME",
        value: "Green Tea Powder (Matcha)",
        confidence: 95,
        ruleRef: "Rule 6(1)(b)"
      },
      {
        key: "netQty",
        label: "NET QUANTITY",
        value: "100 g",
        confidence: 97,
        ruleRef: "Rule 6(1)(c)"
      },
      {
        key: "mfgDate",
        label: "MONTH & YEAR OF MANUFACTURE",
        value: "07/2026",
        confidence: 58,
        ruleRef: "Rule 6(1)(d)"
      },
      {
        key: "mrp",
        label: "RETAIL SALE PRICE",
        value: "MRP ₹850.00 (incl. of all taxes)",
        confidence: 92,
        ruleRef: "Rule 6(1)(e)"
      },
      {
        key: "unitPrice",
        label: "UNIT SALE PRICE",
        value: "₹8.50 per g",
        confidence: 90,
        ruleRef: "Rule 6(11)"
      },
      {
        key: "consumerCare",
        label: "CONSUMER CARE",
        value: "022-4091-8820 · care@zenfoods.in",
        confidence: 86,
        ruleRef: "Rule 6(2)"
      }
    ]
  }
};

export const INITIAL_HISTORY = [
  {
    caseId: "PC-2611-0042",
    productName: "Clearwave Detergent Powder 1 kg",
    date: "22 Nov 2026 · 10:46",
    status: "Partially Compliant",
    presetId: "clearwave"
  },
  {
    caseId: "PC-2611-0041",
    productName: "PureNest Dishwash Liquid 500 ml",
    date: "21 Nov 2026 · 18:12",
    status: "Compliant",
    presetId: "purenest"
  },
  {
    caseId: "PC-2611-0038",
    productName: "Nimbus Hand Wash 200 ml",
    date: "12 Nov 2026 · 09:30",
    status: "Needs Manual Review",
    presetId: "importedMatcha"
  },
  {
    caseId: "PC-2611-0031",
    productName: "Brightline LED Bulb 9 W (pack of 2)",
    date: "08 Nov 2026 · 16:05",
    status: "Compliant",
    presetId: "purenest"
  },
  {
    caseId: "PC-2611-0019",
    productName: "Kraftline Notebook 172 pages",
    date: "02 Nov 2026 · 11:40",
    status: "Non-Compliant",
    presetId: "kraftline"
  },
  {
    caseId: "PC-2610-0094",
    productName: "Sparkle Glass Cleaner 500 ml",
    date: "28 Oct 2026 · 19:22",
    status: "Compliant",
    presetId: "purenest"
  }
];

export const INITIAL_ALERTS = [
  {
    id: 1,
    type: "report",
    title: "Report ready",
    time: "2 min ago",
    unread: true,
    body: "Clearwave Detergent Powder 1 kg — Partially Compliant. Tap to view the rule-wise report."
  },
  {
    id: 2,
    type: "review",
    title: "Inspector review completed",
    time: "1 h ago",
    unread: true,
    body: "Nimbus Hand Wash 200 ml was reviewed by an inspector. Status updated to Compliant."
  },
  {
    id: 3,
    type: "retake",
    title: "Retake suggested",
    time: "Today",
    unread: false,
    body: "Glare was detected on the front panel of your last scan."
  },
  {
    id: 4,
    type: "ack",
    title: "Issue acknowledged",
    time: "Yesterday",
    unread: false,
    body: "Your report on Kraftline Notebook has been forwarded for review."
  },
  {
    id: 5,
    type: "rule",
    title: "Rule library updated",
    time: "18 Nov",
    unread: false,
    body: "Checks now follow the latest notified amendments in the PackCheck rule library."
  }
];