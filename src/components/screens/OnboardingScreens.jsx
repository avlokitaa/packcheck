import React, { useState } from "react";
import { PackageCheck, ScanBarcode, FileCheck2, Shield, Mail, Lock, Phone, ChevronLeft, Check } from "lucide-react";

export function SplashScreen({ onNext }) {
  return (
    <div
      onClick={onNext}
      className="h-full flex flex-col items-center justify-between py-12 px-6 bg-[#F8F5EE] cursor-pointer text-center"
    >
      <div />
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-2xl bg-[#C8F135] border-2 border-[#141413] flex items-center justify-center shadow-sm mb-5">
          <PackageCheck className="w-10 h-10 text-[#141413]" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#141413]">PackCheck</h1>
        <p className="text-sm text-stone-500 mt-1.5">Scan. Verify. Comply.</p>
      </div>
      <div>
        <p className="text-[11px] text-stone-400 leading-relaxed">
          Packaged commodity compliance assistant
          <br />
          Legal Metrology (Packaged Commodities) Rules, 2011
        </p>
        <div className="flex justify-center gap-1.5 mt-4">
          <span className="w-2 h-2 rounded-full bg-[#141413]" />
          <span className="w-2 h-2 rounded-full bg-stone-300" />
          <span className="w-2 h-2 rounded-full bg-stone-300" />
        </div>
      </div>
    </div>
  );
}

export function WelcomeScreen({ onGetStarted, onLogin }) {
  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div className="bg-[#EFECE4] rounded-3xl p-5 flex flex-col items-center justify-center relative h-56">
        <span className="self-end bg-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm text-emerald-700 flex items-center gap-1">
          <Check className="w-3 h-3" /> Net quantity
        </span>
        <div className="w-28 h-36 bg-blue-500 rounded-xl border-2 border-[#141413] flex flex-col items-center justify-between p-2.5 text-[#141413] my-1">
          <div className="text-center">
            <div className="text-[11px] font-black tracking-tight">CLEARWAVE</div>
            <div className="text-[8px] font-medium">Detergent Powder</div>
          </div>
          <div className="w-6 h-6 rounded-full bg-[#C8F135] border border-[#141413]" />
          <div className="bg-white border border-[#141413] px-2 py-0.5 rounded text-[8px] font-bold">
            Net Qty 1 kg
          </div>
        </div>
        <span className="self-start bg-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-sm text-amber-700">
          ⚠ MRP format
        </span>
      </div>

      <div>
        <div className="flex gap-1.5 mb-3">
          <span className="w-5 h-1.5 rounded-full bg-[#141413]" />
          <span className="w-1.5 h-1.5 rounded-full bg-stone-300" />
          <span className="w-1.5 h-1.5 rounded-full bg-stone-300" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#141413] leading-tight">
          Check any pack in under a minute
        </h2>
        <p className="text-xs text-stone-500 mt-2 leading-relaxed">
          Scan the barcode, photograph the label and PackCheck reads every mandatory declaration for you.
        </p>
        <div className="space-y-2.5 mt-4 text-xs font-medium text-stone-700">
          <div className="flex items-center gap-2.5">
            <ScanBarcode className="w-4 h-4 text-stone-600" /> Barcode and label scanning
          </div>
          <div className="flex items-center gap-2.5">
            <FileCheck2 className="w-4 h-4 text-stone-600" /> Rule-wise check of mandatory declarations
          </div>
          <div className="flex items-center gap-2.5">
            <Shield className="w-4 h-4 text-stone-600" /> Evidence-backed compliance reports
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <button
          onClick={onGetStarted}
          className="w-full py-3.5 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-sm text-[#141413] hover:brightness-95"
        >
          Get started
        </button>
        <button
          onClick={onLogin}
          className="w-full py-1.5 text-xs font-bold text-[#141413]"
        >
          I already have an account
        </button>
      </div>
    </div>
  );
}

export function LoginScreen({ currentEmail, onLoginSuccess, onCreateAccount }) {
  const [email, setEmail] = useState(currentEmail || "");

  const handleLogin = () => {
    const cleanEmail = email.trim() || "user@packcheck.in";
    const rawPrefix = cleanEmail.split("@")[0] || "User";
    const cleanName = rawPrefix
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
    onLoginSuccess({ fullName: cleanName || "User", email: cleanEmail });
  };

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div>
        <div className="w-10 h-10 rounded-xl bg-[#C8F135] border border-[#141413] flex items-center justify-center mb-5">
          <PackageCheck className="w-5 h-5 text-[#141413]" />
        </div>
        <h2 className="text-2xl font-extrabold text-[#141413]">Welcome back</h2>
        <p className="text-xs text-stone-500 mt-1">Log in to continue verifying products.</p>

        <div className="space-y-3.5 mt-6">
          <div>
            <label className="text-xs font-semibold text-stone-700">Email</label>
            <div className="mt-1 flex items-center gap-2 bg-white border border-stone-200 rounded-xl px-3 py-2.5">
              <Mail className="w-4 h-4 text-stone-400" />
              <input
                value={email}
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="w-full text-xs focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-stone-700">Password</label>
            <div className="mt-1 flex items-center gap-2 bg-white border border-stone-200 rounded-xl px-3 py-2.5">
              <Lock className="w-4 h-4 text-stone-400" />
              <input type="password" defaultValue="password123" className="w-full text-xs focus:outline-none" />
            </div>
            <div className="text-right mt-1.5">
              <span className="text-[11px] font-semibold text-stone-600">Forgot password?</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogin}
          className="w-full mt-5 py-3.5 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-sm text-[#141413]"
        >
          Log in
        </button>

        <div className="text-center text-[11px] text-stone-400 my-3">or</div>

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-full bg-white border border-[#141413] font-semibold text-xs text-[#141413] flex items-center justify-center gap-2"
        >
          <Phone className="w-3.5 h-3.5" /> Continue with mobile OTP
        </button>
      </div>

      <p className="text-center text-xs text-stone-500">
        New to PackCheck?{" "}
        <button onClick={onCreateAccount} className="font-bold text-[#141413] underline">
          Create an account
        </button>
      </p>
    </div>
  );
}

export function RegisterScreen({ currentUser, onBack, onContinue }) {
  const [fullName, setFullName] = useState(currentUser?.fullName || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [phone, setPhone] = useState(currentUser?.phone || "+91 98765 43210");
  const [role, setRole] = useState("Consumer");

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div>
        <div className="flex items-center justify-between mb-4">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold">Create account</span>
          <div className="w-8" />
        </div>

        <h2 className="text-2xl font-extrabold text-[#141413]">Tell us about you</h2>
        <p className="text-xs text-stone-500 mt-1">
          Consumers can start right away. Inspector accounts are verified by an administrator.
        </p>

        <div className="space-y-3 mt-4">
          <div>
            <label className="text-[11px] font-semibold text-stone-600">Full name</label>
            <input
              value={fullName}
              placeholder="Enter your full name"
              onChange={(e) => setFullName(e.target.value)}
              className="w-full mt-1 bg-white border border-stone-200 rounded-xl px-3 py-2.5 text-xs"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-stone-600">Email</label>
            <input
              value={email}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 bg-white border border-stone-200 rounded-xl px-3 py-2.5 text-xs"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-stone-600">Mobile number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 bg-white border border-stone-200 rounded-xl px-3 py-2.5 text-xs"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-stone-600">I am registering as</label>
            <div className="flex gap-2 mt-1.5">
              {["Consumer", "Inspector"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                    role === r
                      ? "bg-[#141413] text-white border-[#141413]"
                      : "bg-white text-stone-700 border-stone-200"
                  }`}
                >
                  {role === r ? "✓ " : ""}
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() =>
          onContinue({
            fullName: fullName.trim() || "User",
            email: email.trim() || "user@packcheck.in",
            phone,
            role
          })
        }
        className="w-full py-3.5 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-sm text-[#141413]"
      >
        Continue
      </button>
    </div>
  );
}

export function ConsentScreen({ onBack, onAgree }) {
  const [checks, setChecks] = useState([true, true, true, false]);
  const requiredAccepted = checks[0] && checks[1] && checks[2];

  const toggle = (idx) => {
    setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div>
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold text-stone-500">Step 2 of 2</span>
          <div className="w-8" />
        </div>

        <h2 className="text-2xl font-extrabold text-[#141413] mb-3">Terms & Consent</h2>

        <div className="bg-white border border-stone-200 rounded-2xl p-3.5 text-[11px] text-stone-600 space-y-2.5 max-h-44 overflow-y-auto leading-relaxed">
          <p>
            <strong className="text-[#141413]">1. What PackCheck does.</strong> PackCheck reads the declarations printed on a package and compares them with the requirements of the Legal Metrology (Packaged Commodities) Rules, 2011.
          </p>
          <p>
            <strong className="text-[#141413]">2. Advisory results.</strong> Results are an automated assessment. Only an authorised Legal Metrology officer can make a final regulatory determination.
          </p>
          <p>
            <strong className="text-[#141413]">3. Your images.</strong> Label photos are processed to extract text and are stored encrypted with your scan history.
          </p>
        </div>

        <div className="space-y-2.5 mt-4">
          {[
            "I understand results are advisory and not a legal determination.",
            "I agree to my label images being processed for text extraction.",
            "I accept the Terms of Use and Privacy Policy.",
            "Send me compliance tips and rule updates (optional)."
          ].map((label, idx) => (
            <button
              key={idx}
              onClick={() => toggle(idx)}
              className="w-full flex items-start gap-2.5 text-left"
            >
              <span
                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                  checks[idx]
                    ? "bg-[#C8F135] border-[#141413] text-[#141413]"
                    : "bg-white border-stone-300"
                }`}
              >
                {checks[idx] && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
              </span>
              <span className="text-xs text-stone-700 leading-snug">{label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        disabled={!requiredAccepted}
        onClick={onAgree}
        className="w-full py-3.5 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-sm text-[#141413] disabled:opacity-40"
      >
        I agree & continue
      </button>
    </div>
  );
}