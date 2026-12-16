import { useRef, useState } from "react";
import { AvatarOrImage } from "../components/AvatarOrImage";
import { useSwasthya } from "../context/SwasthyaContext";
import { STITCH_IMAGES } from "../types";

type AuthStep = "phone" | "otp" | "register";

export function AuthScreen() {
  const { navigate, registerPatient } = useSwasthya();
  const [step, setStep] = useState<AuthStep>("phone");
  const [phone, setPhone] = useState("+91 98201 44510");
  const [otp, setOtp] = useState(["4", "8", "2", "9"]);
  const [regName, setRegName] = useState("");
  const [regAge, setRegAge] = useState("");
  const [regBlood, setRegBlood] = useState("O+");
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleOtpChange = (index: number, val: string) => {
    const char = val.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = char;
    setOtp(next);
    if (char && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between px-page-margin py-8 bg-surface">
      {/* Header */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("onboarding")}
          aria-label="Back to onboarding"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline text-on-surface shadow-sm hover:bg-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md">arrow_back_ios_new</span>
        </button>
        <span className="px-3 py-1 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface-variant">
          Demo Access
        </span>
      </header>

      {/* Main Auth Card */}
      <main className="flex-1 flex flex-col justify-center gap-6 py-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="font-display text-display-lg-mobile text-on-surface">Welcome back</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Sign in with your mobile number or pick a demo role to explore SwasthyaLink AI.
          </p>
        </div>

        {step === "phone" && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-4">
            <label className="w-full flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface-variant">Mobile Number</span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined absolute left-4 text-on-surface-variant text-title-md"
                  aria-hidden="true"
                >
                  call
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  inputMode="numeric"
                  className="w-full pl-11 pr-4 py-3 rounded-sm bg-surface-container-low border border-outline text-on-surface font-body text-body-md focus:outline-none focus:border-primary-deep focus:ring-1 focus:ring-primary-deep"
                />
              </div>
              <span className="font-body text-label-sm text-on-surface-variant">
                We will simulate a 4-digit OTP verification
              </span>
            </label>

            <button
              type="button"
              onClick={() => setStep("otp")}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer"
            >
              <span>Send OTP</span>
            </button>

            <button
              type="button"
              onClick={() => setStep("register")}
              className="text-center font-label text-label-sm text-primary-deep hover:underline py-1 cursor-pointer"
            >
              New patient? Create profile
            </button>
          </section>
        )}

        {step === "otp" && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-title text-title-md text-on-surface">Verify OTP</h2>
                <p className="font-body text-label-sm text-on-surface-variant">
                  Sent to {phone || "+91 98201 44510"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep("phone")}
                className="font-label text-label-sm text-primary-deep cursor-pointer"
              >
                Edit
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    otpRefs.current[idx] = el;
                  }}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  aria-label={`OTP digit ${idx + 1}`}
                  className="text-center py-3 rounded-sm bg-surface-container-low border border-outline font-mono text-headline-md text-on-surface tabular-nums focus:outline-none focus:border-primary-deep focus:ring-1 focus:ring-primary-deep"
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate("patient-home")}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer"
            >
              <span>Verify &amp; Continue</span>
            </button>
          </section>
        )}

        {step === "register" && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-on-surface">Create Patient Profile</h2>
              <button
                type="button"
                onClick={() => setStep("phone")}
                className="font-label text-label-sm text-primary-deep cursor-pointer"
              >
                Back to Login
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">Full Name</span>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full px-4 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Age</span>
                <input
                  type="number"
                  value={regAge}
                  onChange={(e) => setRegAge(e.target.value)}
                  placeholder="32"
                  className="w-full px-4 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Blood Group</span>
                <select
                  value={regBlood}
                  onChange={(e) => setRegBlood(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
                >
                  <option value="O+">O+</option>
                  <option value="A+">A+</option>
                  <option value="B+">B+</option>
                  <option value="AB+">AB+</option>
                </select>
              </label>
            </div>
            <button
              type="button"
              onClick={() => registerPatient(regName, regAge, regBlood, phone)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 cursor-pointer"
            >
              <span>Create Profile &amp; Enter</span>
            </button>
          </section>
        )}

        {/* Demo Role Selection */}
        <section className="flex flex-col gap-2.5">
          <p className="font-label text-label-sm text-on-surface-variant px-1">
            Quick Demo Role Selection
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate("patient-home")}
              className="bg-surface-container rounded-lg border border-outline p-3.5 shadow-sm flex flex-col gap-2 text-left hover:bg-surface-container-low active:scale-95 transition-transform duration-120 cursor-pointer"
            >
              <div className="flex items-center justify-between w-full">
                <AvatarOrImage
                  src={STITCH_IMAGES.patientAarav}
                  alt="Aarav Sharma"
                  fallbackText="AS"
                  className="w-10 h-10 rounded-full object-cover border border-outline"
                />
                <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                  Patient
                </span>
              </div>
              <div>
                <p className="font-title text-title-md text-on-surface">Aarav Sharma</p>
                <p className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                  SL-2026-4829
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate("doctor-dashboard")}
              className="bg-surface-container rounded-lg border border-outline p-3.5 shadow-sm flex flex-col gap-2 text-left hover:bg-surface-container-low active:scale-95 transition-transform duration-120 cursor-pointer"
            >
              <div className="flex items-center justify-between w-full">
                <AvatarOrImage
                  src={STITCH_IMAGES.doctorAnanya}
                  alt="Dr. Ananya Deshmukh"
                  fallbackText="AD"
                  className="w-10 h-10 rounded-full object-cover border border-outline"
                />
                <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm">
                  Doctor
                </span>
              </div>
              <div>
                <p className="font-title text-title-md text-on-surface">Dr. Ananya</p>
                <p className="font-body text-label-sm text-on-surface-variant">Internal Med</p>
              </div>
            </button>
          </div>
        </section>
      </main>

      <footer className="text-center">
        <p className="font-body text-label-sm text-on-surface-variant">
          Sahyadri Care Hospital · Paperless Demo Prototype
        </p>
      </footer>
    </div>
  );
}
