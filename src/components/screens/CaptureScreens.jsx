import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, Check, Upload, Camera, RotateCcw, AlertTriangle, Sparkles } from "lucide-react";

export function BarcodeScanScreen({ product, onBack, onCaptureLabels, onUploadPhotos }) {
  const fileRef = useRef(null);

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onUploadPhotos(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div>
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold">New verification</span>
          <div className="w-8" />
        </div>

        <div className="text-[10px] font-bold tracking-wider text-stone-400 uppercase mb-2">
          1 OF 4 · IDENTIFY PRODUCT
        </div>

        {/* Simulated Viewfinder */}
        <div className="bg-[#181715] rounded-3xl p-5 flex flex-col items-center justify-center h-52 relative overflow-hidden">
          <div className="w-52 h-24 border-2 border-[#C8F135] rounded-xl flex flex-col items-center justify-center bg-white/5 relative">
            <div className="w-44 h-0.5 bg-[#C8F135] shadow-[0_0_8px_#C8F135] mb-2" />
            <div className="text-white/80 font-mono text-xs tracking-widest">{product.gtin}</div>
          </div>
          <span className="mt-4 bg-black/60 text-white text-[11px] px-3 py-1 rounded-full">
            Scan the barcode
          </span>
        </div>

        {/* Product Found Card */}
        <div className="mt-3 bg-emerald-50/80 border border-emerald-200 rounded-2xl p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Product found
            </span>
            <span className="text-[10px] font-mono text-stone-500">EAN-13 · {product.gtin}</span>
          </div>
          <div className="text-sm font-extrabold text-[#141413] mt-1">{product.name}</div>
          <div className="text-[11px] text-stone-500">
            {product.manufacturerShort} · {product.weight}
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="bg-white border border-stone-200 rounded-2xl p-3 flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-[#141413]">No barcode?</div>
            <div className="text-[11px] text-stone-500">Go straight to label photos</div>
          </div>
          <button
            onClick={() => fileRef.current?.click()}
            className="px-3 py-1.5 rounded-full border border-stone-300 text-xs font-semibold flex items-center gap-1"
          >
            <Upload className="w-3 h-3" /> Upload
          </button>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
        </div>

        <button
          onClick={onCaptureLabels}
          className="w-full py-3.5 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-sm text-[#141413]"
        >
          Capture label photos
        </button>
      </div>
    </div>
  );
}

export function CameraCaptureScreen({ product, onBack, onCaptured }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [panel, setPanel] = useState("Front");
  const [cameraActive, setCameraActive] = useState(false);

  useEffect(() => {
    let stream;
    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: "environment" } })
      .then((s) => {
        stream = s;
        if (videoRef.current) {
          videoRef.current.srcObject = s;
          setCameraActive(true);
        }
      })
      .catch(() => setCameraActive(false));

    return () => {
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const handleShutter = () => {
    if (cameraActive && videoRef.current && canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.width = 480;
      canvas.height = 600;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
      onCaptured(dataUrl, false);
    } else {
      // Simulated capture with glare warning on first capture
      onCaptured(null, true);
    }
  };

  return (
    <div className="h-full flex flex-col justify-between bg-[#141413] text-white p-5">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex gap-1.5">
          {["Front", "Back", "Side"].map((p) => (
            <button
              key={p}
              onClick={() => setPanel(p)}
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                panel === p ? "bg-[#C8F135] text-[#141413]" : "bg-white/10 text-stone-300"
              }`}
            >
              {p === "Front" ? "✓ Front" : p}
            </button>
          ))}
        </div>
        <span className="text-xs text-stone-400">1/3</span>
      </div>

      {/* Viewfinder */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-[#C8F135]/70 h-80 bg-stone-900 flex flex-col items-center justify-center">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${cameraActive ? "block" : "hidden"}`}
        />
        {!cameraActive && (
          <div className="w-44 h-56 bg-blue-500 rounded-2xl border-2 border-white/80 p-3 flex flex-col justify-between text-[#141413] shadow-lg">
            <div className="text-center">
              <div className="font-black text-sm tracking-tight">CLEARWAVE</div>
              <div className="text-[10px]">Detergent Powder</div>
            </div>
            <div className="text-[9px] bg-white/90 rounded-lg p-2 space-y-0.5 font-mono">
              <div>Net Qty: {product.weight}</div>
              <div>MRP ₹199</div>
              <div>Unit: ₹0.20 per g</div>
              <div>Mfd: 08/2026</div>
            </div>
          </div>
        )}
        <span className="absolute bottom-3 bg-black/70 text-[11px] px-3 py-1 rounded-full">
          Hold steady · avoid glare ({panel} panel)
        </span>
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="flex flex-col items-center pb-2">
        <button
          onClick={handleShutter}
          className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center p-1 hover:scale-105 transition"
        >
          <span className="w-full h-full rounded-full bg-[#C8F135] flex items-center justify-center text-[#141413]">
            <Camera className="w-6 h-6" />
          </span>
        </button>
        <span className="text-[11px] text-stone-400 mt-2">
          {cameraActive ? "Laptop webcam live · Tap to capture" : "Tap shutter to capture panel"}
        </span>
      </div>
    </div>
  );
}

export function ImagePreviewScreen({ capturedImage, hasGlare, onBack, onRetake, onUsePhoto }) {
  return (
    <div className="h-full flex flex-col justify-between p-5 bg-[#F8F5EE]">
      <div>
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold">Review photo</span>
          <div className="w-8" />
        </div>

        {/* Captured Image Preview */}
        <div className="bg-[#EFECE4] rounded-3xl p-4 h-52 flex items-center justify-center overflow-hidden relative">
          {capturedImage ? (
            <img src={capturedImage} alt="Captured label" className="h-full w-full object-cover rounded-2xl" />
          ) : (
            <div className="w-40 h-44 bg-blue-500 rounded-2xl border-2 border-[#141413] p-3 flex flex-col justify-between text-[#141413]">
              <div className="font-black text-xs text-center">CLEARWAVE</div>
              <div className="bg-white rounded-lg p-2 text-[9px] font-semibold space-y-0.5">
                <div>Net Qty 1 kg</div>
                <div>MRP ₹199</div>
                <div>Unit sale price ₹0.20 per g</div>
                <div>Mfd: 08/2026</div>
              </div>
            </div>
          )}
        </div>

        {/* Image Quality Assessment Card */}
        <div className="mt-3 bg-white border border-stone-200 rounded-2xl p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold text-[#141413]">Image quality</span>
            <span className="text-[11px] font-semibold text-stone-500">
              {hasGlare ? "0.78 · 12 MP" : "0.94 · 12 MP"}
            </span>
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2 text-emerald-700 font-medium">
              <Check className="w-3.5 h-3.5" /> Focus is sharp
            </div>
            <div className="flex items-center gap-2 text-emerald-700 font-medium">
              <Check className="w-3.5 h-3.5" /> Resolution is sufficient
            </div>
            {hasGlare ? (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 mt-1 text-amber-900">
                <div className="font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" /> Glare on the front label
                </div>
                <div className="text-[11px] text-amber-800 mt-0.5">
                  Tilt the pack slightly and retake this photo
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <Sparkles className="w-3.5 h-3.5" /> Lighting & glare check passed
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={onRetake}
          className="py-3 rounded-full bg-white border border-[#141413] font-bold text-xs text-[#141413] flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Retake
        </button>
        <button
          onClick={onUsePhoto}
          className="py-3 rounded-full bg-[#C8F135] border border-[#141413] font-bold text-xs text-[#141413]"
        >
          Use photo
        </button>
      </div>
    </div>
  );
}