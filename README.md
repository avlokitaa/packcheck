📦 PackCheck — Packaged Commodity Compliance & Verification System

PackCheck is an interactive web application designed to automate the inspection and verification of mandatory declarations on packaged commodities (such as MRP, Net Quantity, Manufacturer/Packer details, Date of Manufacture, and Customer Care info) in accordance with Legal Metrology (Packaged Commodities) regulations.

Built with React, Vite, and Tesseract.js, PackCheck serves both Consumers (who want to verify product labels and report discrepancies) and Inspectors (who review flagged verification cases and enforce compliance).

✨ Key Features

🔍 Automated OCR Label Extraction (tesseract.js): Parses uploaded or captured packaging images to extract key regulatory declarations automatically.

⚖️ Rule-Based Compliance Engine: Evaluates extracted declarations against configurable RegulatoryRule criteria to flag missing, illegible, or non-compliant fields.

👥 Dual Role Workflows:

Consumer Mode: End-to-end guided flow from onboarding and image capture to instant compliance verification and violation reporting.

Inspector Queue Mode: Dedicated dashboard for reviewing pending VerificationCase submissions, inspecting OCR confidence scores, and approving/rejecting compliance flags.

🎛️ Interactive Demo & Screen Navigator: Built-in PackCheck Demo Controls and a quick-jump screen bar (6.1 Splash through 6.13 Result) with preloaded sample products (e.g., Clearwave Detergent Powder 1 kg, PureNest Dishwash Liquid 500 ml) for rapid testing and demonstrations.

📄 Compliance Reporting: Generates structured verification summaries and audit trails for flagged commodities.

🏗️ System Architecture & Domain Model

PackCheck is structured around core domain entities modeled for regulatory inspection workflows:

Actors: Consumer, Inspector, Administrator

Core Entities:

Product & ProductImage: Stores product metadata and uploaded front/back label imagery.

OCRResult & ExtractedDeclaration: Holds raw text recognition output and structured key-value fields (MRP, Net Weight, Batch No., Mfg Date).

RegulatoryRule & ComplianceCheck: Defines mandatory packaging standards and records pass/fail evaluations per field.

VerificationCase: Tracks the lifecycle of an inspection from submission (Pending) to final resolution (Compliant / Non-Compliant).

📂 Project Structure

packcheck/
├── public/                 # Static assets and sample packaging images
├── src/
│   ├── components/         # Reusable UI components & screen flows (e.g., OnboardingScreens.jsx)
│   ├── data/               # Preset product datasets, regulatory rules, and mock inspector queues
│   ├── engine/             # OCR parsing logic (ocrParser.js) & compliance evaluation rules
│   ├── report/             # Compliance report generators and summary views
│   ├── App.jsx             # Main application shell, role switcher, and demo control bar
│   └── main.jsx            # Vite entry point
├── index.html
├── package.json
└── vite.config.js


🚀 Getting Started

Prerequisites

Node.js (v18.0 or higher recommended)

npm or yarn

Installation

Clone the repository

git clone https://github.com/your-username/packcheck.git
cd packcheck


Install dependencies

npm install


Start the development server

npm run dev



Frontend Framework: React + Vite

Icons: lucide-react

Optical Character Recognition: tesseract.js

Styling: CSS / PostCSS
