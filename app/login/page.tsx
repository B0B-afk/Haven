"use client";
import { useState, useRef, useEffect } from "react";
import { Shield, Camera, AlertTriangle } from "lucide-react";

export default function LoginPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [photoTaken, setPhotoTaken] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [warned, setWarned] = useState(false);
  const [warningSeconds, setWarningSeconds] = useState(30);
  const [kicked, setKicked] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [showAdminInput, setShowAdminInput] = useState(false);
  const [adminCode, setAdminCode] = useState("");
  const [adminError, setAdminError] = useState(false);
  const [holding, setHolding] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (step !== 2 || photoTaken || kicked) return;
    const interval = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) { clearInterval(interval); setWarned(true); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [step, photoTaken, kicked]);

  useEffect(() => {
    if (!warned || photoTaken || kicked) return;
    const interval = setInterval(() => {
      setWarningSeconds(prev => {
        if (prev <= 1) { clearInterval(interval); setKicked(true); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [warned, photoTaken, kicked]);

  const startCamera = async () => {
    setStep(2);
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(s);
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch { }
  };

  const takePhoto = () => {
    if (canvasRef.current && videoRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      ctx?.drawImage(videoRef.current, 0, 0, 320, 240);
      stream?.getTracks().forEach(t => t.stop());
      setPhotoTaken(true);
      setTimeout(() => { window.location.href = "/home"; }, 1000);
    }
  };

  const handleLogoHoldStart = () => {
    setHolding(true);
    holdTimer.current = setTimeout(() => {
      setShowAdminInput(true);
      setHolding(false);
    }, 5000);
  };

  const handleLogoHoldEnd = () => {
    if (holdTimer.current) {
      clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
    setHolding(false);
  };

  const handleAdminSubmit = () => {
    if (adminCode === "B0B)") {
      window.location.href = "/admin";
    } else {
      setAdminError(true);
      setAdminCode("");
      setTimeout(() => setAdminError(false), 2000);
    }
  };

  const inputClass = "w-full bg-[#F5F0E8] border border-[#D8CFC4] rounded-lg px-4 py-3 text-[#1B3A2D] placeholder-[#B0A090] text-sm outline-none focus:border-[#2D5A3D]";
  const labelClass = "text-[#6B5740] text-xs tracking-widest block mb-2";

  return (
    <main className="min-h-screen bg-[#F5F0E8] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">

        <div className="text-center mb-8">
          <div
            className="inline-block px-6 py-3 cursor-default select-none"
            onMouseDown={handleLogoHoldStart}
            onMouseUp={handleLogoHoldEnd}
            onTouchStart={handleLogoHoldStart}
            onTouchEnd={handleLogoHoldEnd}
            style={{ WebkitUserSelect: "none" }}
          >
            <h1 className={`text-4xl font-bold tracking-[6px] transition-colors duration-300 ${holding ? "text-[#2D5A3D]" : "text-[#1B3A2D]"}`}>
              HAVEN
            </h1>
          </div>
          <p className="text-[#6B5740] text-sm tracking-widest">your travel companion</p>
        </div>

        {showAdminInput && (
          <div className="bg-white border border-[#D8CFC4] rounded-2xl p-4 shadow-sm mb-4">
            <p className="text-[#6B5740] text-xs tracking-widest mb-2">ENTER ACCESS CODE</p>
            <div className="flex gap-2">
              <input
                className={inputClass + " flex-1"}
                type="password"
                placeholder="••••"
                value={adminCode}
                onChange={e => setAdminCode(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleAdminSubmit()}
                autoFocus
              />
              <button
                onClick={handleAdminSubmit}
                className="bg-[#1B3A2D] text-[#F5F0E8] px-4 rounded-lg text-sm font-medium"
              >
                Go
              </button>
            </div>
            {adminError && <p className="text-red-500 text-xs mt-2">Incorrect code.</p>}
          </div>
        )}

        <div className="bg-white border border-[#D8CFC4] rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2].map((s) => (
              <div key={s} className={`h-1.5 rounded-full transition-all ${step === s ? "w-8 bg-[#1B3A2D]" : "w-4 bg-[#D8CFC4]"}`} />
            ))}
          </div>

          {step === 1 && (
            <div>
              <div className="mb-4">
                <label className={labelClass}>EMAIL</label>
                <input className={inputClass} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="mb-6">
                <label className={labelClass}>PASSWORD</label>
                <input className={inputClass} type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
              <button
                onClick={() => email && password && startCamera()}
                className="w-full bg-[#1B3A2D] text-[#F5F0E8] font-semibold py-3 rounded-lg text-sm tracking-wide hover:bg-[#2D5A3D] transition-colors mb-4"
              >
                Sign In
              </button>
              <div className="text-center text-[#B0A090] text-xs mb-4">— or continue with —</div>
              <button className="w-full border border-[#D8CFC4] text-[#1B3A2D] py-3 rounded-lg text-sm mb-3 hover:border-[#1B3A2D] transition-colors flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 15 18" fill="#1B3A2D">
                  <path d="M14.4 13.5c-.3.7-.6 1.3-1 1.9-.5.8-1 1.3-1.4 1.6-.5.5-1.1.7-1.7.7-.4 0-.9-.1-1.5-.4-.6-.2-1.1-.4-1.6-.4-.5 0-1 .1-1.6.4-.6.2-1 .4-1.4.4-.6 0-1.2-.2-1.7-.7-.5-.4-1-.9-1.4-1.7C1 14.8.6 14 .3 13.1.1 12.1 0 11.2 0 10.3c0-1 .2-1.9.6-2.7.3-.6.8-1.1 1.4-1.5.6-.4 1.2-.6 1.9-.6.4 0 1 .1 1.7.4.7.2 1.1.4 1.3.4.2 0 .7-.2 1.5-.4.8-.3 1.4-.4 2-.3 1.4.1 2.4.7 3 1.7-1.2.7-1.8 1.8-1.8 3.1 0 1 .4 1.9 1.1 2.6.3.3.7.6 1.2.8l-.5.7zM10.8.4c0 .8-.3 1.6-.8 2.2-.6.7-1.3 1.1-2.1 1-.1-.8.2-1.6.7-2.2C9.1.8 9.9.4 10.7.3l.1.1z"/>
                </svg>
                Continue with Apple
              </button>
              <button className="w-full border border-[#D8CFC4] text-[#1B3A2D] py-3 rounded-lg text-sm hover:border-[#1B3A2D] transition-colors flex items-center justify-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.2l6.8-6.8C35.7 2.2 30.2 0 24 0 14.8 0 6.9 5.4 3 13.3l7.9 6.1C12.7 13 17.9 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17z"/>
                  <path fill="#FBBC05" d="M10.9 28.6A14.8 14.8 0 0 1 9.5 24c0-1.6.3-3.2.8-4.6L2.4 13.3A23.9 23.9 0 0 0 0 24c0 3.9.9 7.5 2.5 10.8l8.4-6.2z"/>
                  <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.5-5.8c-2 1.4-4.6 2.2-7.7 2.2-6.1 0-11.3-4.1-13.1-9.7l-8.3 6.4C6.8 42.5 14.8 48 24 48z"/>
                </svg>
                Continue with Google
              </button>
              <div className="mt-4 bg-[#F5F0E8] border border-[#D8CFC4] rounded-lg p-3 flex gap-2 items-start">
                <Shield size={16} className="text-[#2D5A3D] mt-0.5 shrink-0" />
                <p className="text-[#6B5740] text-xs leading-relaxed">Age verification required on signup. Your safety is our priority.</p>
              </div>
            </div>
          )}

          {step === 2 && !kicked && (
            <div>
              <h2 className="text-[#1B3A2D] font-semibold text-base mb-1">Identity verification</h2>
              <p className="text-[#6B5740] text-xs mb-4 leading-relaxed">Please take a quick selfie to confirm it's you.</p>
              {warned && !photoTaken && (
                <div className="bg-red-50 border border-red-300 rounded-lg p-3 mb-4 flex gap-2 items-start">
                  <AlertTriangle size={16} className="text-red-500 mt-0.5 shrink-0" />
                  <p className="text-red-600 text-xs leading-relaxed">
                    You haven't taken a photo. If you don't take one in the next <span className="font-bold">{warningSeconds}s</span> you will be removed from Haven.
                  </p>
                </div>
              )}
              {!photoTaken && (
                <div className="relative mb-4">
                  <video ref={videoRef} autoPlay playsInline muted className="w-full rounded-lg bg-[#F5F0E8]" style={{height: 200, objectFit: "cover"}} />
                  <canvas ref={canvasRef} width={320} height={240} className="hidden" />
                  {!warned && (
                    <div className="absolute top-2 right-2 bg-[#1B3A2D] text-[#F5F0E8] text-xs px-2 py-1 rounded-full">
                      {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}
                    </div>
                  )}
                </div>
              )}
              {photoTaken && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 text-center">
                  <p className="text-green-700 text-sm font-medium">Photo verified! Welcome to Haven.</p>
                </div>
              )}
              {!photoTaken && (
                <button onClick={takePhoto} className="w-full bg-[#1B3A2D] text-[#F5F0E8] font-semibold py-3 rounded-lg text-sm flex items-center justify-center gap-2 hover:bg-[#2D5A3D] transition-colors">
                  <Camera size={16} /> Take Photo
                </button>
              )}
            </div>
          )}

          {kicked && (
            <div className="text-center py-4">
              <AlertTriangle size={32} className="text-red-400 mx-auto mb-3" />
              <h2 className="text-[#1B3A2D] font-semibold mb-2">Session ended</h2>
              <p className="text-[#6B5740] text-xs mb-4 leading-relaxed">You did not complete identity verification. Please try again.</p>
              <button onClick={() => { setStep(1); setSecondsLeft(180); setWarned(false); setWarningSeconds(30); setKicked(false); }} className="w-full bg-[#1B3A2D] text-[#F5F0E8] py-3 rounded-lg text-sm">
                Try Again
              </button>
            </div>
          )}
        </div>

        <p className="text-center text-[#B0A090] text-sm mt-4">
          No account? <a href="/signup" className="text-[#1B3A2D] font-medium">Create one</a>
        </p>
      </div>
    </main>
  );
}
