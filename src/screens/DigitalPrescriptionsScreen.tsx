import { useState } from "react";
import { AvatarOrImage } from "../components/AvatarOrImage";
import { useSwasthya } from "../context/SwasthyaContext";
import { STITCH_IMAGES } from "../types";

export function DigitalPrescriptionsScreen() {
  const { state, navigate, togglePrescriptionReminder } = useSwasthya();
  const [tab, setTab] = useState<"active" | "history">("active");
  const [showToast, setShowToast] = useState(false);

  const activeList = state.prescriptions.filter((p) => p.status === "active");
  const historyList = state.prescriptions.filter((p) => p.status === "history");

  const handleDownloadPdf = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const getBadgeTone = (tone: "primary" | "secondary" | "accent") => {
    if (tone === "secondary") return "bg-secondary-container text-on-secondary-container";
    if (tone === "accent") return "bg-accent-container text-on-accent-container";
    return "bg-primary-container text-on-primary-container";
  };

  return (
    <div className="min-h-screen flex flex-col px-page-margin py-6 gap-5 bg-surface">
      {/* Contextual Header */}
      <header className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("patient-home")}
          aria-label="Back to Home"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline text-on-surface shadow-sm hover:bg-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md">arrow_back_ios_new</span>
        </button>
        <h1 className="font-headline text-title-md text-on-surface">Digital Prescriptions</h1>
        <button
          type="button"
          onClick={handleDownloadPdf}
          aria-label="Download Prescription PDF"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline text-on-surface shadow-sm hover:bg-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md">picture_as_pdf</span>
        </button>
      </header>

      {/* PDF Toast */}
      {showToast && (
        <div className="px-4 py-3 rounded-lg bg-primary-container text-on-primary-container border border-outline flex items-center gap-2.5">
          <span className="material-symbols-outlined text-primary-deep">check_circle</span>
          <p className="font-body text-label-sm">
            Prescription_SL20264829.pdf prepared (simulated).
          </p>
        </div>
      )}

      {/* Doctor-Approved Attribution */}
      <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex items-center gap-3">
        <AvatarOrImage
          src={STITCH_IMAGES.doctorAnanya}
          alt="Dr. Ananya Deshmukh"
          fallbackText="AD"
          className="w-11 h-11 rounded-full object-cover border border-outline shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className="font-label text-label-sm text-primary-deep">
            Doctor-Approved Prescription
          </p>
          <p className="font-title text-title-md text-on-surface truncate">
            Dr. Ananya Deshmukh, MD
          </p>
        </div>
        <span className="font-mono text-label-sm text-on-surface-variant shrink-0">15 Dec</span>
      </section>

      {/* Tabs: Active vs History */}
      <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-surface-container-low border border-outline">
        <button
          type="button"
          onClick={() => setTab("active")}
          className={`py-2 rounded-full font-label text-label-sm cursor-pointer transition-colors ${
            tab === "active"
              ? "bg-primary-deep text-on-primary-deep"
              : "text-on-surface-variant"
          }`}
        >
          Active ({activeList.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("history")}
          className={`py-2 rounded-full font-label text-label-sm cursor-pointer transition-colors ${
            tab === "history"
              ? "bg-primary-deep text-on-primary-deep"
              : "text-on-surface-variant"
          }`}
        >
          History ({historyList.length})
        </button>
      </div>

      {/* Active Prescriptions */}
      {tab === "active" ? (
        <main className="flex flex-col gap-3.5">
          {activeList.map((rx) => (
            <article
              key={rx.id}
              className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-headline text-title-md text-on-surface">{rx.name}</h2>
                  <p className="font-body text-label-sm text-on-surface-variant">{rx.subtitle}</p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${getBadgeTone(
                    rx.durationTone
                  )}`}
                >
                  {rx.duration}
                </span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-outline gap-2">
                <span className="font-body text-label-sm text-on-surface-variant">
                  {rx.schedule}
                </span>
                <button
                  type="button"
                  onClick={() => togglePrescriptionReminder(rx.id)}
                  className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer ${
                    rx.reminderOn
                      ? "bg-primary-container text-on-primary-container"
                      : "bg-surface-container-low text-on-surface-variant border border-outline"
                  }`}
                >
                  {rx.reminderOn ? "Reminder On" : "Reminder Off"}
                </button>
              </div>
            </article>
          ))}

          <button
            type="button"
            onClick={() => navigate("ai-chat")}
            className="w-full py-3.5 rounded-full bg-surface-container border border-outline text-on-surface font-label text-label-lg flex items-center justify-center gap-2 shadow-sm hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-primary-deep text-title-md">
              auto_awesome
            </span>
            <span>Ask Swasthya AI About Medicines</span>
          </button>
        </main>
      ) : (
        <section className="flex flex-col gap-3">
          {historyList.map((rx) => (
            <article
              key={rx.id}
              className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex items-center justify-between gap-2"
            >
              <div>
                <h3 className="font-title text-title-md text-on-surface">{rx.name}</h3>
                <p className="font-body text-label-sm text-on-surface-variant">{rx.subtitle}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label text-label-sm shrink-0">
                Completed
              </span>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
