import { useState } from "react";
import { useSwasthya } from "../context/SwasthyaContext";

const STEP_LABELS = [
  "Personal Info",
  "Medical History",
  "Document Uploads",
  "Department",
  "Admission Details",
  "Digital Consent",
  "Confirmed",
];

const DEPARTMENTS = [
  {
    name: "General Medicine",
    doctor: "Dr. Ananya Deshmukh",
    ward: "Ward 4B",
  },
  {
    name: "Cardiology",
    doctor: "Dr. Rohan Kulkarni",
    ward: "Ward 2A",
  },
  {
    name: "Orthopedics",
    doctor: "Dr. Vikram Joshi",
    ward: "Ward 3C",
  },
];

export function DigitalAdmissionScreen() {
  const { state, navigate, updateAdmission, confirmAdmission } = useSwasthya();
  const [step, setStep] = useState(1);
  const [validationError, setValidationError] = useState<string | null>(null);
  const adm = state.admission;

  const toggleAllergy = (item: string) => {
    if (item === "None") {
      updateAdmission({ allergies: ["None"] });
      return;
    }
    const filtered = adm.allergies.filter((a) => a !== "None");
    if (filtered.includes(item)) {
      updateAdmission({ allergies: filtered.filter((a) => a !== item) });
    } else {
      updateAdmission({ allergies: [...filtered, item] });
    }
  };

  const handleStepChange = (delta: number) => {
    setValidationError(null);

    if (delta > 0 && step === 1) {
      if (!adm.fullName.trim() || !adm.age.trim() || !adm.emergencyContact.trim()) {
        setValidationError("Please fill in the required fields before continuing.");
        return;
      }
    }

    if (delta > 0 && step === 6) {
      if (!adm.consentAccepted) {
        setValidationError("Please accept the digital consent checkbox to complete admission.");
        return;
      }
      confirmAdmission();
    }

    setStep((prev) => Math.min(7, Math.max(1, prev + delta)));
  };

  return (
    <div className="min-h-screen flex flex-col justify-between px-page-margin py-6 bg-surface">
      <div>
        {/* Contextual Header */}
        <header className="flex items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={() => navigate("patient-home")}
            aria-label="Back to Home"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline text-on-surface shadow-sm hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md">arrow_back_ios_new</span>
          </button>
          <div className="text-center">
            <h1 className="font-headline text-title-md text-on-surface">Paperless Admission</h1>
            <p className="font-label text-label-sm text-on-surface-variant">
              Step {step} of 7 · {STEP_LABELS[step - 1]}
            </p>
          </div>
          <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-mono text-label-sm tabular-nums">
            {step}/7
          </div>
        </header>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden mb-6">
          <div
            className="h-full bg-primary-deep rounded-full transition-all duration-260"
            style={{ width: `${Math.round((step / 7) * 100)}%` }}
          />
        </div>
      </div>

      {/* Multi-Step Form Content */}
      <main className="flex-1 flex flex-col gap-4">
        {validationError && (
          <div
            role="alert"
            className="px-4 py-2.5 rounded-lg bg-error-container text-on-error-container font-body text-label-sm"
          >
            {validationError}
          </div>
        )}

        {step === 1 && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">Personal Information</h2>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Full Legal Name *
              </span>
              <input
                type="text"
                value={adm.fullName}
                onChange={(e) => updateAdmission({ fullName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Age *</span>
                <input
                  type="number"
                  value={adm.age}
                  onChange={(e) => updateAdmission({ age: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-on-surface-variant">Gender</span>
                <select
                  value={adm.gender}
                  onChange={(e) => updateAdmission({ gender: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Emergency Contact *
              </span>
              <input
                type="tel"
                value={adm.emergencyContact}
                onChange={(e) => updateAdmission({ emergencyContact: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
              />
            </label>
          </section>
        )}

        {step === 2 && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">Medical History</h2>
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm text-on-surface-variant">
                Known Allergies
              </span>
              <div className="flex flex-wrap gap-2">
                {["Penicillin", "Sulfa Drugs", "None"].map((allergy) => {
                  const active = adm.allergies.includes(allergy);
                  return (
                    <button
                      key={allergy}
                      type="button"
                      onClick={() => toggleAllergy(allergy)}
                      className={`px-3.5 py-1.5 rounded-full font-label text-label-sm border border-outline cursor-pointer transition-colors ${
                        active
                          ? "bg-accent-container text-on-accent-container"
                          : "bg-surface-container-low text-on-surface"
                      }`}
                    >
                      {allergy}
                    </button>
                  );
                })}
              </div>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Current Symptoms / Reason for Admission
              </span>
              <textarea
                rows={3}
                value={adm.symptoms}
                onChange={(e) => updateAdmission({ symptoms: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
              />
            </label>
          </section>
        )}

        {step === 3 && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">Document Uploads</h2>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => updateAdmission({ aadhaarUploaded: "Aadhaar_Card_Aarav.pdf" })}
                className="w-full p-4 rounded-lg border border-dashed border-primary bg-surface-container-low flex items-center justify-between text-left hover:bg-primary-container/40 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary-deep text-headline-md">
                    badge
                  </span>
                  <div>
                    <p className="font-title text-label-lg text-on-surface">Aadhaar / ABHA ID</p>
                    <p className="font-body text-label-sm text-primary-deep">
                      Uploaded · {adm.aadhaarUploaded}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-primary-deep">check_circle</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  updateAdmission({ insuranceUploaded: "StarHealth_Policy_884120.pdf" })
                }
                className={`w-full p-4 rounded-lg border border-dashed bg-surface-container-low flex items-center justify-between text-left hover:bg-primary-container/40 cursor-pointer ${
                  adm.insuranceUploaded ? "border-primary" : "border-outline-variant"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`material-symbols-outlined text-headline-md ${
                      adm.insuranceUploaded ? "text-primary-deep" : "text-secondary"
                    }`}
                  >
                    upload_file
                  </span>
                  <div>
                    <p className="font-title text-label-lg text-on-surface">
                      Health Insurance Card
                    </p>
                    <p
                      className={`font-body text-label-sm ${
                        adm.insuranceUploaded ? "text-primary-deep" : "text-on-surface-variant"
                      }`}
                    >
                      {adm.insuranceUploaded
                        ? `Uploaded · ${adm.insuranceUploaded}`
                        : "Tap to simulate upload"}
                    </p>
                  </div>
                </div>
                <span
                  className={`material-symbols-outlined ${
                    adm.insuranceUploaded ? "text-primary-deep" : "text-on-surface-variant"
                  }`}
                >
                  {adm.insuranceUploaded ? "check_circle" : "add_circle"}
                </span>
              </button>
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
            <h2 className="font-headline text-headline-md text-on-surface">Select Department</h2>
            <div className="grid grid-cols-1 gap-2.5">
              {DEPARTMENTS.map((dept) => {
                const selected = adm.department === dept.name;
                return (
                  <button
                    key={dept.name}
                    type="button"
                    onClick={() =>
                      updateAdmission({
                        department: dept.name,
                        doctor: dept.doctor,
                        ward: dept.ward,
                      })
                    }
                    className={`p-3.5 rounded-lg border text-left flex items-center justify-between cursor-pointer ${
                      selected
                        ? "border-primary-deep bg-primary-container"
                        : "border-outline bg-surface-container-low"
                    }`}
                  >
                    <div>
                      <p
                        className={`font-title text-title-md ${
                          selected ? "text-on-primary-container" : "text-on-surface"
                        }`}
                      >
                        {dept.name}
                      </p>
                      <p
                        className={`font-body text-label-sm ${
                          selected ? "text-on-primary-container" : "text-on-surface-variant"
                        }`}
                      >
                        {dept.doctor} · {dept.ward}
                      </p>
                    </div>
                    <span
                      className={`material-symbols-outlined ${
                        selected ? "text-primary-deep" : "text-on-surface-variant"
                      }`}
                    >
                      {selected ? "radio_button_checked" : "radio_button_unchecked"}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {step === 5 && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">Admission Details</h2>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Preferred Room Type
              </span>
              <select
                value={adm.roomType}
                onChange={(e) => updateAdmission({ roomType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
              >
                <option value="Single Private Room (₹4,500/day)">
                  Single Private Room (₹4,500/day)
                </option>
                <option value="Semi-Private Room (₹2,800/day)">
                  Semi-Private Room (₹2,800/day)
                </option>
                <option value="General Care Ward (₹1,500/day)">
                  General Care Ward (₹1,500/day)
                </option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Admission Date
              </span>
              <input
                type="date"
                value={adm.admissionDate}
                onChange={(e) => updateAdmission({ admissionDate: e.target.value })}
                className="w-full px-4 py-2.5 rounded-sm bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
              />
            </label>
          </section>
        )}

        {step === 6 && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-on-surface">Digital Consent</h2>
            <p className="font-body text-body-md text-on-surface-variant">
              I authorize Sahyadri Care Hospital to perform diagnostic evaluations and clinical care
              under {adm.doctor}.
            </p>
            <label className="flex items-start gap-3 p-3 rounded-sm bg-surface-container-low border border-outline cursor-pointer">
              <input
                type="checkbox"
                checked={adm.consentAccepted}
                onChange={(e) => updateAdmission({ consentAccepted: e.target.checked })}
                className="mt-1 rounded text-primary-deep focus:ring-primary-deep"
              />
              <span className="font-body text-label-sm text-on-surface">
                I confirm all medical history &amp; insurance details are accurate and consent to
                paperless admission.
              </span>
            </label>
          </section>
        )}

        {step === 7 && (
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-lg">verified</span>
            </div>
            <div>
              <h2 className="font-headline text-headline-lg text-on-surface">
                Admission Confirmed
              </h2>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                Your paperless check-in at Sahyadri Care Hospital is complete.
              </p>
            </div>
            <div className="w-full bg-surface-container-low rounded-lg p-4 border border-outline flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface-variant">
                Assigned Patient ID
              </span>
              <span className="font-mono text-headline-md text-on-surface tabular-nums">
                {state.patients.aarav.id}
              </span>
              <span className="font-body text-label-sm text-primary-deep">
                {adm.ward} · Bed 12 · {adm.doctor}
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate("patient-home")}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm cursor-pointer"
            >
              <span>Go to Patient Dashboard</span>
            </button>
          </section>
        )}
      </main>

      {/* Bottom Stepper Controls */}
      {step < 7 && (
        <footer className="flex items-center gap-3 pt-4">
          {step > 1 && (
            <button
              type="button"
              onClick={() => handleStepChange(-1)}
              className="px-5 py-3.5 rounded-full bg-surface-container border border-outline font-label text-label-lg text-on-surface cursor-pointer"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={() => handleStepChange(1)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer"
          >
            <span>{step === 6 ? "Confirm Admission" : "Save & Continue"}</span>
            <span className="material-symbols-outlined text-title-md">arrow_forward</span>
          </button>
        </footer>
      )}
    </div>
  );
}
