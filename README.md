# 📦 PackCheck — Smart Packaged Commodity Compliance & Verification System

> **Smart India Hackathon (SIH) Problem Statement: `SIH26034`**  
> *Software system to check compliance of Packaged Commodities under the Legal Metrology (Packaged Commodities) Rules, 2011 by scanning products, images, and labels.*

**PackCheck** transforms manual, error-prone label inspections into a fast, guided, evidence-backed workflow. By combining barcode lookup, image quality checks, OCR/Vision AI text extraction, and a versioned Legal Metrology rule engine, it helps consumers and enforcement inspectors verify pre-packaged goods in seconds.

---

## 🎯 What Issue Does PackCheck Resolve?

Under India's **Legal Metrology (Packaged Commodities) Rules, 2011**, every pre-packaged retail commodity must carry specific, conspicuous declarations (manufacturer/packer details, net quantity, MRP inclusive of all taxes, unit sale price, date of manufacture, and consumer care contact).

Currently, verifying compliance suffers from four major bottlenecks:
1. **Manual Inspection Bottlenecks:** Consumers and Legal Metrology field officers must read tiny print across multiple package panels (front, back, sides) and manually cross-reference statutory formats.
2. **Complex Applicability & Exemptions:** Determining whether a product falls under **Rule 3 exclusions** (e.g., packages > 25 kg/25 L, industrial/institutional packs, or > 50 kg bags of cement/fertiliser/agricultural produce) or **Rule 26 exemptions** requires deep regulatory knowledge.
3. **Format & Wording Violations:** Packages frequently include mandatory fields in non-prescribed formats—such as stating `"MRP ₹199"` without `"inclusive of all taxes"` (**Rule 6(1)(e)**), declaring unit sale price in grams instead of per kg for a 1 kg pack (**Rule 6(11)**), or omitting Country of Origin on imported goods (**Rule 6(1)(aa)**).
4. **Lack of Auditable Evidence:** Manual checks produce inconsistent outcomes across reviewers and leave no structured, image-backed trail for disputes or enforcement escalation.

### How PackCheck Solves It
* **Automated Multi-Panel Extraction:** Captures front, back, and side panels with real-time quality checks (focus, glare, resolution) and extracts English/Hindi (**Rule 9(4)**) declarations via OCR with per-field confidence scores.
* **Human-in-the-Loop Accuracy:** Flags low-confidence OCR fields for user correction before evaluation and routes ambiguous or failed-extraction cases (after 3 retries / 60s timeout) to a verified **Inspector Queue**.
* **Dynamic Applicability & Rule Engine:** Evaluates mandatory presence and format rules concurrently against a **versioned rule library** (treating rules as data, not hardcoded logic) while automatically filtering out Rule 3/26 exemptions and flagging FSSAI/Cosmetics overlaps.
* **Advisory Legal Safeguard:** Generates downloadable, evidence-cropped PDF compliance reports clearly marked as *automated assessments*—assisting consumers and officers while preserving statutory determination for authorised Legal Metrology authorities.

---

## ✨ Core Features

* **4-Step Guided Verification Flow:** `Identify` (EAN-13/UPC barcode scan + GTIN check-digit validation or label-only fallback) → `Capture` (panel quality scoring) → `Review` (confidence-scored OCR verification & manual correction) → `Result` (rule-wise pass/fail breakdown).
* **Role-Based Workflows:**
  * **Consumer:** Scan products, review extracted declarations, download PDF reports, view scan history, and dispute/report incorrect results.
  * **Inspector:** Review flagged or disputed cases in a dedicated queue, inspect label evidence, and record official review decisions with remarks.
  * **Administrator:** Manage users/roles, resolve reported issues, and publish versioned updates to the regulatory rule library.
* **Concurrent Rule Evaluation:** Checks declaration presence (**Rule 6(1) & 6(2)**) and value/unit formatting (**Rule 6(1)(e), Rule 6(11), Rule 7(2)**) in parallel, producing outcomes of `Compliant`, `Partially Compliant`, `Non-Compliant`, or `Needs Manual Review`.
* **Interactive Demo & Screen Explorer:** Includes built-in **PackCheck Demo Controls**, product scan presets (e.g., *Clearwave Detergent Powder 1 kg*, *PureNest Dishwash Liquid 500 ml*), and a full UI screen stepper (`6.1 Splash` through `6.19 Notifications`).

---

## 🏗️ System Architecture & Domain Model

PackCheck is designed around a modular object-oriented architecture:

* **Domain Entities:**
  * `User` (Abstract) → `Consumer`, `Inspector`, `Administrator`
  * `VerificationCase` → Central lifecycle entity (`Initiated` → `Capturing` → `Extraction Pending` → `Information Extracted` → `Rule Evaluation` → `Assessed` / `Requires Manual Review` → `Report Generated` → `Archived`)
  * `ProductImage`, `OCRResult`, `ExtractedDeclaration` → Tracks panel captures, retry attempts (max 3), confidence scores, and user corrections
  * `RegulatoryRule` & `ApplicabilityCondition` → Versioned rules evaluated via `ComplianceCheck` (`PASS`, `FAIL`, `NOT_APPLICABLE`, `NEEDS_REVIEW`)
  * `ComplianceReport`, `ManualReview`, `IssueReport`, `Notification`

---

## 🛠️ Tech Stack

* **Frontend Prototype:** React, Vite, Tailwind CSS, Lucide React (`lucide-react`)
* **OCR Engine:** Tesseract.js (`tesseract.js`) / Cloud Vision AI REST integration
* **Target Production Architecture:** Mobile-first client (Android 9.0+ / iOS 15+), containerized REST/JSON microservices, PostgreSQL relational database, and encrypted object storage (compliant with the *Digital Personal Data Protection Act, 2023*).

---

## 📂 Project Structure

```text
packcheck/
├── public/                 # Static assets & sample product presets
├── src/
│   ├── components/         # UI screens (6.1 Splash to 6.19 Notifications), Demo Controls, Inspector Queue
│   ├── data/               # Versioned Legal Metrology rule definitions & sample product catalog
│   ├── engine/             # ocrParser.js, image quality validator, and compliance rule evaluator
│   ├── report/             # Rule-wise evidence summary & PDF report generator
│   ├── App.jsx             # Main application state & screen navigation controller
│   └── main.jsx            # Entry point
├── package.json
└── vite.config.js
