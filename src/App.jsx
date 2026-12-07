import React, { useMemo, useState } from "react";
import { PRODUCT_PRESETS, INITIAL_HISTORY, INITIAL_ALERTS } from "./data/presets";
import { evaluateCompliance } from "./engine/complianceEngine";
import { extractDeclarationsFromImage } from "./engine/ocrParser";
import { PresenterBar } from "./components/PresenterBar";
import { BottomNav } from "./components/BottomNav";
import {
  SplashScreen,
  WelcomeScreen,
  LoginScreen,
  RegisterScreen,
  ConsentScreen
} from "./components/screens/OnboardingScreens";
import { HomeScreen } from "./components/screens/HomeScreen";
import {
  BarcodeScanScreen,
  CameraCaptureScreen,
  ImagePreviewScreen
} from "./components/screens/CaptureScreens";
import {
  ExtractingScreen,
  ReviewDetailsScreen,
  VerifyingScreen
} from "./components/screens/VerificationScreens";
import {
  ResultScreen,
  RuleDetailsScreen,
  ComplianceReportScreen
} from "./components/screens/ResultScreens";
import {
  HistoryScreen,
  ProductDetailsScreen,
  ProfileScreen,
  AlertsScreen
} from "./components/screens/SecondaryScreens";

const TAB_SCREENS = ["home", "history", "alerts", "profile"];

export default function App() {
  const [screen, setScreen] = useState("home");
  const [role, setRole] = useState("Consumer");
  const [user, setUser] = useState({
    fullName: "Avlokita Pathania",
    email: "avlokita.p@bmsce.ac.in",
    phone: "+91 98765 43210"
  });
  const [presetId, setPresetId] = useState("clearwave");
  const [customGtin, setCustomGtin] = useState("");
  const [declarations, setDeclarations] = useState(PRODUCT_PRESETS.clearwave.declarations);
  const [correctedKeys, setCorrectedKeys] = useState([]);
  const [capturedImage, setCapturedImage] = useState(null);
  const [hasGlare, setHasGlare] = useState(true);
  const [wordCount, setWordCount] = useState(412);
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);

  const product = useMemo(() => {
    const base = PRODUCT_PRESETS[presetId];
    return customGtin ? { ...base, gtin: customGtin } : base;
  }, [presetId, customGtin]);

  const evaluation = useMemo(
    () => evaluateCompliance(product, declarations, correctedKeys),
    [product, declarations, correctedKeys]
  );

  const handleSelectPreset = (newId) => {
    setPresetId(newId);
    setCustomGtin("");
    setDeclarations(PRODUCT_PRESETS[newId].declarations);
    setCorrectedKeys([]);
    setCapturedImage(null);
    setHasGlare(true);
  };

  const handleUpdateField = (key, newValue) => {
    setDeclarations((prev) =>
      prev.map((d) => (d.key === key ? { ...d, value: newValue, confidence: 100 } : d))
    );
    if (!correctedKeys.includes(key)) {
      setCorrectedKeys((prev) => [...prev, key]);
    }
  };

  const handleAutoFixAll = () => {
    setDeclarations((prev) =>
      prev.map((d) => {
        if (d.key === "mrp") return { ...d, value: "MRP ₹199.00 (incl. of all taxes)", confidence: 100 };
        if (d.key === "unitPrice") return { ...d, value: "₹199.00 per kg", confidence: 100 };
        if (d.key === "consumerCare") return { ...d, value: "1800 123 4567 · care@clearwave.example", confidence: 100 };
        return d;
      })
    );
    setCorrectedKeys(["mrp", "unitPrice", "consumerCare"]);
  };

  const handleImageProvided = async (dataUrl) => {
    setCapturedImage(dataUrl);
    setHasGlare(false);
    setScreen("extracting");
    const parsed = await extractDeclarationsFromImage(dataUrl, product.declarations);
    setWordCount(parsed.wordCount);
    setDeclarations(parsed.declarations);
  };

  const handleConfirmAndVerify = () => {
    setScreen("verifying");
    setHistory((prev) => {
      const updatedEntry = {
        caseId: product.caseId,
        productName: `${product.name} ${product.weight}`,
        date: "Just now",
        status: evaluation.overallStatus,
        presetId: product.id
      };
      return [updatedEntry, ...prev.filter((h) => h.caseId !== product.caseId)];
    });
  };

  const handleReportIssue = () => {
    setAlerts((prev) => [
      {
        id: Date.now(),
        type: "ack",
        title: "Dispute submitted",
        time: "Just now",
        unread: true,
        body: `Issue report by ${user.fullName} on ${product.name} (${product.caseId}) queued for inspector review.`
      },
      ...prev
    ]);
  };

  const firstName = (user.fullName || "User").trim().split(/\s+/)[0];
  const unreadAlertsCount = alerts.filter((a) => a.unread).length;

  return (
    <div className="min-h-screen bg-[#1c1b18] py-4 px-3 flex flex-col items-center justify-center">
      <PresenterBar
        activePresetId={presetId}
        onSelectPreset={handleSelectPreset}
        role={role}
        onToggleRole={setRole}
        activeScreen={screen}
        onNavigate={setScreen}
      />

      <div className="w-[385px] h-[780px] bg-[#F8F5EE] rounded-[46px] border-[10px] border-[#111110] shadow-2xl overflow-hidden flex flex-col relative">
        <div className="px-6 pt-2.5 pb-1.5 bg-[#F8F5EE] flex items-center justify-between text-[11px] font-bold text-[#141413] shrink-0">
          <span>9:41</span>
          <div className="w-24 h-4 bg-[#111110] rounded-full" />
          <span>5G · 100%</span>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar">
          {screen === "splash" && <SplashScreen onNext={() => setScreen("welcome")} />}
          {screen === "welcome" && (
            <WelcomeScreen
              onGetStarted={() => setScreen("register")}
              onLogin={() => setScreen("login")}
            />
          )}
          {screen === "login" && (
            <LoginScreen
              currentEmail={user.email}
              onLoginSuccess={({ fullName, email }) => {
                setUser((prev) => ({
                  ...prev,
                  fullName: email === prev.email ? prev.fullName : fullName,
                  email
                }));
                setScreen("home");
              }}
              onCreateAccount={() => setScreen("register")}
            />
          )}
          {screen === "register" && (
            <RegisterScreen
              currentUser={user}
              onBack={() => setScreen("welcome")}
              onContinue={({ fullName, email, phone, role: selectedRole }) => {
                setUser({ fullName, email, phone: phone || user.phone });
                setRole(selectedRole);
                setScreen("consent");
              }}
            />
          )}
          {screen === "consent" && (
            <ConsentScreen
              onBack={() => setScreen("register")}
              onAgree={() => setScreen("home")}
            />
          )}

          {screen === "home" && (
            <HomeScreen
              userName={firstName}
              role={role}
              history={history}
              unreadAlerts={unreadAlertsCount}
              onStartScan={() => setScreen("scan")}
              onStartCamera={() => setScreen("camera")}
              onUploadImage={handleImageProvided}
              onOpenHistory={() => setScreen("history")}
              onOpenAlerts={() => setScreen("alerts")}
              onOpenInspectorQueue={() => setScreen("alerts")}
              onSelectHistoryItem={(item) => {
                handleSelectPreset(item.presetId || "clearwave");
                setScreen("product");
              }}
            />
          )}

          {screen === "scan" && (
            <BarcodeScanScreen
              product={product}
              onUpdateGtin={setCustomGtin}
              onBack={() => setScreen("home")}
              onCaptureLabels={() => setScreen("camera")}
              onUploadPhotos={handleImageProvided}
            />
          )}
          {screen === "camera" && (
            <CameraCaptureScreen
              product={product}
              onBack={() => setScreen("scan")}
              onCaptured={(img, glareFlag) => {
                setCapturedImage(img);
                setHasGlare(glareFlag);
                setScreen("preview");
              }}
            />
          )}
          {screen === "preview" && (
            <ImagePreviewScreen
              capturedImage={capturedImage}
              hasGlare={hasGlare}
              onBack={() => setScreen("camera")}
              onRetake={() => {
                setHasGlare(false);
                setScreen("camera");
              }}
              onUsePhoto={() => setScreen("extracting")}
            />
          )}

          {screen === "extracting" && (
            <ExtractingScreen
              wordCount={wordCount}
              onComplete={() => setScreen("review")}
            />
          )}
          {screen === "review" && (
            <ReviewDetailsScreen
              declarations={declarations}
              onUpdateField={handleUpdateField}
              onAutoFixAll={handleAutoFixAll}
              onBack={() => setScreen("preview")}
              onConfirm={handleConfirmAndVerify}
            />
          )}
          {screen === "verifying" && (
            <VerifyingScreen
              evaluation={evaluation}
              onComplete={() => setScreen("result")}
            />
          )}

          {screen === "result" && (
            <ResultScreen
              product={product}
              evaluation={evaluation}
              onBack={() => setScreen("home")}
              onViewRules={() => setScreen("rules")}
              onOpenReport={() => setScreen("report")}
            />
          )}
          {screen === "rules" && (
            <RuleDetailsScreen
              evaluation={evaluation}
              onBack={() => setScreen("result")}
              onOpenReport={() => setScreen("report")}
            />
          )}
          {screen === "report" && (
            <ComplianceReportScreen
              product={product}
              evaluation={evaluation}
              declarations={declarations}
              onBack={() => setScreen("result")}
              onReportIssue={handleReportIssue}
            />
          )}

          {screen === "history" && (
            <HistoryScreen
              history={history}
              onSelectItem={(item) => {
                handleSelectPreset(item.presetId || "clearwave");
                setScreen("product");
              }}
            />
          )}
          {screen === "product" && (
            <ProductDetailsScreen
              product={product}
              evaluation={evaluation}
              onBack={() => setScreen("history")}
              onVerifyAgain={() => setScreen("scan")}
              onOpenReport={() => setScreen("report")}
            />
          )}
          {screen === "profile" && (
            <ProfileScreen
              user={user}
              role={role}
              historyCount={history.length}
              onLogout={() => setScreen("login")}
            />
          )}
          {screen === "alerts" && (
            <AlertsScreen
              alerts={alerts}
              role={role}
              onMarkAllRead={() =>
                setAlerts((prev) => prev.map((a) => ({ ...a, unread: false })))
              }
              onApproveManualCase={() =>
                setHistory((prev) =>
                  prev.map((h) =>
                    h.status === "Needs Manual Review" ? { ...h, status: "Compliant" } : h
                  )
                )
              }
            />
          )}
        </div>

        {TAB_SCREENS.includes(screen) && (
          <BottomNav
            activeScreen={screen}
            onNavigate={setScreen}
            unreadCount={unreadAlertsCount}
          />
        )}
      </div>
    </div>
  );
}