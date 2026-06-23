"use client";
import { useState, useRef, useEffect } from "react";
import { Shield, ChevronRight, Camera, AlertTriangle } from "lucide-react";

const getAgeGroup = (age: number) => {
  if (age < 13) return null;
  if (age <= 17) return "13–17";
  if (age <= 27) return "18–27";
  if (age <= 37) return "28–37";
  if (age <= 47) return "38–47";
  if (age <= 57) return "48–57";
  if (age <= 67) return "58–67";
  if (age <= 77) return "68–77";
  if (age <= 84) return "78–84";
  return "85+";
};

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDob] = useState("");
  const [ageGroup, setAgeGroup] = useState("");
  const [error, setError] = useState("");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [photoTaken, setPhotoTaken] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [warned, setWarned] = useState(false);
  const [warningSeconds, setWarningSeconds] = useState(30);
  const [kicked, setKicked] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (step !== 3 || photoTaken || kicked) return;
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

  const handleDobChange = (val: string) => {
    setDob(val);
    setError("");
    if (val) {
      const age = Math.floor((Date.now() - new Date(val).getTime()) / (1000 * 60 * 60 * 24 * 365));
      const group = getAgeGroup(age);
      if (!group) {
        setError("You must be at least 13 years old to use Haven.");
        setAgeGroup("");
      } else {
        setAgeGroup(group);
      }
    }
  };

  const startCamera = async () => {
    setStep(3);
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(s);
      if (videoRef.current) videoRef.current.srcObject = s;
    } catch {}
  };

  const takePhoto = () => {
    if (canvasRef.current && videoRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      ctx?.drawImage(videoRef.current, 0, 0, 320, 240);
      stream?.getTracks().forEach(t => t.stop());
      setPhotoTaken(true);
      setTimeout(() => { window.location.href = "/home"; }, 1500);
    }
  };

  const inputClass = "w-full bg-[#F5F0E8] border border-[#D8CFC4] rounded-lg px-4 py-3 text-[#1B3A2D] placeholder-[#B0A090] text-sm outline-none focus:border-[#2D5A3D]";
  const labelClass = "text-[#6B5740] text-xs tracking-widest block mb-2";

  return (
    <main className="min-h-screen bg-[#F5F0E8] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-[6px] text-[#1B3A2D] mb-2">HAVEN</h1>
          <p className="text-[#6B5740] text-sm tracking-widest">your travel companion</p>
        </div>

        <div className="bg-white border border-[#D8CFC4] rounded-2xl p-6 shadow-sm">

          {/* Step indicators */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`h-1.5 rounded-full transition-all ${step === s ? "w-8 bg-[#1B3A2D]" : s < step ? "w-4 bg-[#2D5A3D]" : "w-4 bg-[#D8CFC4]"}`} />
            ))}
          </div>

          {/* Step 1 — Account info */}
          {step === 1 && (
            <div>
              <h2 className="text-[#1B3A2D] font-semibold text-base mb-4">Create your account</h2>
              <div className="mb-4">
                <label className={labelClass}>FULL NAME</label>
                <input className={inputClass} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="mb-4">
                <label className={labelClass}>EMAIL</label>
                <input className={inputClass} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="mb-6">
                <label className={labelClass}>PASSWORD</label>
                <input className={inputClass} type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
              </div>
              <button
                onClick={() => name && email && password && setStep(2)}
                className="w-full bg-[#1B3A2D] text-[#F5F0E8] font-semibold py-3 rounded-lg text-sm tracking-wide hover:bg-[#2D5A3D] transition-colors flex items-center justify-center gap-2"
              >
                Continue <ChevronRight size={16} />
              </button>
            </div>
          )}

          {/* Step 2 — Age verification */}
          {step === 2 && (
            <div>
              <h2 className="text-[#1B3A2D] font-semibold text-base mb-1">Age verification</h2>
              <p className="text-[#6B5740] text-xs mb-4 leading-relaxed">We use your date of birth to keep Haven safe and place you in the right community group.</p>
              <div className="mb-4">
                <label className={labelClass}>DATE OF BIRTH</label>
                <input className={inputClass} type="date" value={dob} onChange={e => handleDobChange(e.target.value)} />
              </div>
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                  <p className="text-red-600 text-xs">{error}</p>
                </div>
              )}
              {ageGroup && !error && (
                <div className="bg-[#F5F0E8] border border-[#D8CFC4] rounded-lg p-3 mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-[#6B5740] text-xs tracking-widest mb-0.5">YOUR COMMUNITY GROUP</p>
                    <p className="text-[#1B3A2D] font-semibold text-sm">
                      {ageGroup === "13–17" ? "Teens (13–17)" : ageGroup === "85+" ? "85+ Open Community" : `Ages ${ageGroup}`}
                    </p>
                  </div>
                  <Shield size={20} className="text-[#2D5A3D]" />
                </div>
              )}
              <button
                onClick={() => ageGroup && !error && startCamera()}
                className="w-full bg-[#1B3A2D] text-[#F5F0E8] font-semibold py-3 rounded-lg text-sm tracking-wide hover:bg-[#2D5A3D] transition-colors mb-3 disabled:opacity-50"
              >
                Continue to photo verification
              </button>
              <button onClick={() => setStep(1)} className="w-full text-[#6B5740] text-sm py-2">Back</button>
            </div>
          )}

          {/* Step 3 — Selfie verification */}
          {step === 3 && !kicked && (
            <div>
              <h2 className="text-[#1B3A2D] font-semibold text-base mb-1">Identity check</h2>
              <p className="text-[#6B5740] text-xs mb-4 leading-relaxed">Take a quick selfie so we can verify your identity and keep Haven safe.</p>

              {warned && !photoTaken && (
                <div className="bg-red-50 border border-red-300 rounded-lg p-3 mb-4 flex gap-2 items-start">
                  <AlertTriangle size={16} className="text-red-500 mt-0.5 shrink-0" />
                  <p className="text-red-600 text-xs leading-relaxed">
                    No photo taken. You have <span className="font-bold">{warningSeconds}s</span> before being removed from signup.
                  </p>
                </div>
              )}

              {!photoTaken && (
                <div className="relative mb-4">
                  <video ref={videoRef} autoPlay playsInline muted className="w-full rounded-xl bg-[#F5F0E8]" style={{ height: 200, objectFit: "cover" }} />
                  <canvas ref={canvasRef} width={320} height={240} className="hidden" />
                  {!warned && (
                    <div className="absolute top-2 right-2 bg-[#1B3A2D] text-[#F5F0E8] text-xs px-2 py-1 rounded-full">
                      {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}
                    </div>
                  )}
                </div>
              )}

              {photoTaken && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 text-center">
                  <p className="text-green-700 text-sm font-medium">Verified! Setting up your account...</p>
                </div>
              )}

              {!photoTaken && (
                <button onClick={takePhoto} className="w-full bg-[#1B3A2D] text-[#F5F0E8] font-semibold py-3 rounded-lg text-sm flex items-center justify-center gap-2 hover:bg-[#2D5A3D] transition-colors">
                  <Camera size={16} /> Take Selfie
                </button>
              )}
            </div>
          )}

          {kicked && (
            <div className="text-center py-4">
              <AlertTriangle size={32} className="text-red-400 mx-auto mb-3" />
              <h2 className="text-[#1B3A2D] font-semibold mb-2">Signup cancelled</h2>
              <p className="text-[#6B5740] text-xs mb-4 leading-relaxed">Identity verification was not completed. Please try again.</p>
              <button onClick={() => { setStep(1); setSecondsLeft(180); setWarned(false); setWarningSeconds(30); setKicked(false); setPhotoTaken(false); }}
                className="w-full bg-[#1B3A2D] text-[#F5F0E8] py-3 rounded-lg text-sm">
                Start over
              </button>
            </div>
          )}

          <div className="mt-4 bg-[#F5F0E8] border border-[#D8CFC4] rounded-lg p-3 flex gap-2 items-start">
            <Shield size={16} className="text-[#2D5A3D] mt-0.5 shrink-0" />
            <p className="text-[#6B5740] text-xs leading-relaxed">Haven uses AI to verify your age. You must be 13 or older to join.</p>
          </div>
        </div>

        <p className="text-center text-[#B0A090] text-sm mt-4">
          Already have an account? <a href="/login" className="text-[#1B3A2D] font-medium">Sign in</a>
        </p>
      </div>
    </main>
  );
}
