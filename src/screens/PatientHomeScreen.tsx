import { useState } from "react";
import { AvatarOrImage } from "../components/AvatarOrImage";
import { BottomNav } from "../components/BottomNav";
import { useSwasthya } from "../context/SwasthyaContext";
import { STITCH_IMAGES } from "../types";

export function PatientHomeScreen() {
  const { state, navigate } = useSwasthya();
  const [notifOpen, setNotifOpen] = useState(false);
  const patient = state.patients.aarav;

  return (
    <div className="min-h-screen relative flex flex-col bg-surface">
      {/* Top Greeting Header */}
      <header className="px-page-margin pt-6 pb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => navigate("profile-settings")}
            aria-label="Open profile settings"
            className="shrink-0 rounded-full cursor-pointer"
          >
            <AvatarOrImage
              src={STITCH_IMAGES.patientAarav}
              alt={patient.name}
              fallbackText="AS"
              className="w-12 h-12 rounded-full object-cover border border-outline shadow-sm"
            />
          </button>
          <div className="min-w-0">
            <p className="font-body text-label-sm text-on-surface-variant">Good morning</p>
            <h1 className="font-headline text-headline-md text-on-surface truncate">
              {patient.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => navigate("doctor-dashboard")}
            aria-label="Switch to Doctor View"
            className="px-3 py-1.5 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface-variant hover:bg-surface-container-low cursor-pointer whitespace-nowrap shrink-0"
          >
            Doctor View
          </button>
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
            aria-expanded={notifOpen}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline text-on-surface shadow-sm hover:bg-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md">notifications</span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary-deep" />
          </button>
        </div>
      </header>

      {/* Notification Drawer */}
      {notifOpen && (
        <div className="mx-page-margin mb-3 bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <p className="font-title text-title-md text-on-surface">Recent Updates</p>
            <button
              type="button"
              onClick={() => setNotifOpen(false)}
              className="font-label text-label-sm text-primary-deep cursor-pointer"
            >
              Close
            </button>
          </div>
          <div className="bg-surface-container-low rounded-sm p-2.5 flex items-start gap-2.5">
            <span className="material-symbols-outlined text-primary-deep text-title-md shrink-0">
              check_circle
            </span>
            <p className="font-body text-label-sm text-on-surface">
              Morning vitals &amp; CBC report reviewed by Dr. Ananya Deshmukh.
            </p>
          </div>
          <div className="bg-surface-container-low rounded-sm p-2.5 flex items-start gap-2.5">
            <span className="material-symbols-outlined text-secondary text-title-md shrink-0">
              medication
            </span>
            <p className="font-body text-label-sm text-on-surface">
              Reminder: Augmentin 625 Duo due after breakfast at 9:00 AM.
            </p>
          </div>
        </div>
      )}

      {/* Main Scrollable Content */}
      <main className="flex-1 px-page-margin pb-28 flex flex-col gap-5">
        {/* Patient ID & Admission Status Card */}
        <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-label text-label-sm text-on-surface-variant">
                {patient.hospital}
              </p>
              <p className="font-mono text-title-md text-on-surface tabular-nums mt-0.5">
                ID: {patient.id}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm whitespace-nowrap shrink-0">
              {state.dischargeCompleted
                ? "Discharged"
                : `Admitted · ${state.admission.ward || patient.ward}`}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline">
            <div>
              <p className="font-label text-label-sm text-on-surface-variant">Bed</p>
              <p className="font-title text-title-md text-on-surface tabular-nums">{patient.bed}</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-on-surface-variant">Blood</p>
              <p className="font-title text-title-md text-on-surface">{patient.bloodGroup}</p>
            </div>
            <div>
              <p className="font-label text-label-sm text-on-surface-variant">Discharge</p>
              <p className="font-title text-title-md text-on-surface">{patient.dischargeDate}</p>
            </div>
          </div>
        </section>

        {/* Signature Swasthya AI Assistant Card */}
        <section className="bg-primary-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-primary-deep text-on-primary-deep flex items-center justify-center shadow-sm shrink-0">
                <span className="material-symbols-outlined text-title-md">auto_awesome</span>
              </div>
              <div>
                <h2 className="font-headline text-title-md text-on-primary-container">
                  Swasthya AI Assistant
                </h2>
                <p className="font-body text-label-sm text-on-primary-container">
                  Ask about medicines, bills, or reports
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate("ai-chat")}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-sm shadow-sm hover:opacity-95 cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-label-lg">chat_bubble</span>
              <span>Chat Now</span>
            </button>
            <button
              type="button"
              onClick={() => navigate("ai-voice")}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-surface-container text-on-surface border border-outline font-label text-label-sm shadow-sm hover:bg-surface-container-low cursor-pointer whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-label-lg">mic</span>
              <span>Voice Mode</span>
            </button>
          </div>
        </section>

        {/* Assigned Doctor Card */}
        <button
          type="button"
          onClick={() => navigate("doctor-dashboard")}
          className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex items-center justify-between gap-3 hover:bg-surface-container-low text-left cursor-pointer w-full"
        >
          <div className="flex items-center gap-3 min-w-0">
            <AvatarOrImage
              src={STITCH_IMAGES.doctorAnanya}
              alt="Dr. Ananya Deshmukh"
              fallbackText="AD"
              className="w-12 h-12 rounded-full object-cover border border-outline shrink-0"
            />
            <div className="min-w-0">
              <p className="font-label text-label-sm text-on-surface-variant">Assigned Physician</p>
              <h3 className="font-title text-title-md text-on-surface truncate">
                Dr. Ananya Deshmukh
              </h3>
              <p className="font-body text-label-sm text-on-surface-variant truncate">
                MD, Internal Medicine · Morning Round 10:30 AM
              </p>
            </div>
          </div>
          <span className="material-symbols-outlined text-on-surface-variant shrink-0">
            chevron_right
          </span>
        </button>

        {/* Quick Action Bubbles (6 Actions) */}
        <section className="flex flex-col gap-3">
          <h2 className="font-headline text-title-md text-on-surface px-1">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => navigate("digital-admission")}
              className="bg-surface-container rounded-lg border border-outline p-3.5 shadow-sm flex items-center gap-3 hover:bg-surface-container-low active:scale-95 transition-transform duration-120 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md">assignment_ind</span>
              </div>
              <span className="font-label text-label-sm text-on-surface">My Admission</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("ai-chat")}
              className="bg-surface-container rounded-lg border border-outline p-3.5 shadow-sm flex items-center gap-3 hover:bg-surface-container-low active:scale-95 transition-transform duration-120 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md">forum</span>
              </div>
              <span className="font-label text-label-sm text-on-surface">Talk to AI</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("prescriptions")}
              className="bg-surface-container rounded-lg border border-outline p-3.5 shadow-sm flex items-center gap-3 hover:bg-surface-container-low active:scale-95 transition-transform duration-120 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md">medication</span>
              </div>
              <span className="font-label text-label-sm text-on-surface">Prescriptions</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("bills-insurance")}
              className="bg-surface-container rounded-lg border border-outline p-3.5 shadow-sm flex items-center gap-3 hover:bg-surface-container-low active:scale-95 transition-transform duration-120 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md">payments</span>
              </div>
              <span className="font-label text-label-sm text-on-surface">Bills &amp; Insurance</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("medical-records")}
              className="bg-surface-container rounded-lg border border-outline p-3.5 shadow-sm flex items-center gap-3 hover:bg-surface-container-low active:scale-95 transition-transform duration-120 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md">folder_shared</span>
              </div>
              <span className="font-label text-label-sm text-on-surface">Medical Records</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("digital-discharge")}
              className="bg-surface-container rounded-lg border border-outline p-3.5 shadow-sm flex items-center gap-3 hover:bg-surface-container-low active:scale-95 transition-transform duration-120 text-left cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md">verified</span>
              </div>
              <span className="font-label text-label-sm text-on-surface">Discharge</span>
            </button>
          </div>
        </section>

        {/* Today's Care Timeline */}
        <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-md text-on-surface">Today&apos;s Care Timeline</h2>
            <span className="font-label text-label-sm text-on-surface-variant">16 Dec 2026</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-outline">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-deep text-title-md">
                stethoscope
              </span>
              <div>
                <p className="font-title text-label-lg text-on-surface">Morning Doctor Round</p>
                <p className="font-body text-label-sm text-on-surface-variant">
                  Dr. Ananya Deshmukh · Discharge Review
                </p>
              </div>
            </div>
            <span className="font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0">
              10:30 AM
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate("medical-records")}
            className="flex items-center justify-between py-1 text-left cursor-pointer hover:opacity-85"
          >
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-title-md">
                science
              </span>
              <div>
                <p className="font-title text-label-lg text-on-surface">CBC &amp; CRP Lab Panel</p>
                <p className="font-body text-label-sm text-on-surface-variant">
                  Report ready in Medical Records
                </p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
              Normal
            </span>
          </button>
        </section>
      </main>

      <BottomNav active="patient-home" />
    </div>
  );
}
