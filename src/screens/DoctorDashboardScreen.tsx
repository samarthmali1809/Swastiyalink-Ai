import { useState } from "react";
import { AvatarOrImage } from "../components/AvatarOrImage";
import { useSwasthya } from "../context/SwasthyaContext";
import { STITCH_IMAGES } from "../types";

export function DoctorDashboardScreen() {
  const {
    state,
    navigate,
    setActivePatientKey,
    toggleDischargeApproval,
    addDoctorNote,
    addPrescription,
    replyPatientQuery,
  } = useSwasthya();

  const [noteInput, setNoteInput] = useState("");
  const [rxModalOpen, setRxModalOpen] = useState(false);
  const [rxMed, setRxMed] = useState("");
  const [rxDose, setRxDose] = useState("");

  const activeKey = state.activePatientKey;
  const activePatient = state.patients[activeKey];
  const notes = state.doctorNotes.filter((n) => n.patientKey === activeKey);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteInput.trim()) return;
    addDoctorNote(activeKey, noteInput);
    setNoteInput("");
  };

  const handleSaveRx = () => {
    if (!rxMed.trim()) return;
    addPrescription(rxMed, rxDose);
    setRxMed("");
    setRxDose("");
    setRxModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col px-page-margin py-6 gap-5 bg-surface">
      {/* Doctor Profile Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <AvatarOrImage
            src={STITCH_IMAGES.doctorAnanya}
            alt="Dr. Ananya Deshmukh"
            fallbackText="AD"
            className="w-12 h-12 rounded-full object-cover border border-outline shadow-sm shrink-0"
          />
          <div className="min-w-0">
            <h1 className="font-headline text-title-md text-on-surface truncate">
              Dr. Ananya Deshmukh
            </h1>
            <p className="font-body text-label-sm text-on-surface-variant truncate">
              MD, Internal Medicine · Ward 4B
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate("patient-home")}
          className="px-3 py-1.5 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface-variant hover:bg-surface-container-low cursor-pointer whitespace-nowrap shrink-0"
        >
          Patient View
        </button>
      </header>

      {/* Assigned Patients Selector */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-md text-on-surface">Assigned Patients (2)</h2>
          <span className="font-label text-label-sm text-on-surface-variant">Morning Round</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setActivePatientKey("aarav")}
            className={`p-3 rounded-lg border text-left flex items-center gap-2.5 cursor-pointer transition-colors ${
              activeKey === "aarav"
                ? "border-primary-deep bg-primary-container"
                : "border-outline bg-surface-container"
            }`}
          >
            <AvatarOrImage
              src={STITCH_IMAGES.patientAarav}
              alt="Aarav Sharma"
              fallbackText="AS"
              className="w-9 h-9 rounded-full object-cover shrink-0"
            />
            <div className="min-w-0">
              <p
                className={`font-title text-label-lg truncate ${
                  activeKey === "aarav" ? "text-on-primary-container" : "text-on-surface"
                }`}
              >
                {state.patients.aarav.shortName}
              </p>
              <p
                className={`font-mono text-label-sm tabular-nums ${
                  activeKey === "aarav" ? "text-on-primary-container" : "text-on-surface-variant"
                }`}
              >
                Bed {state.patients.aarav.bed}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActivePatientKey("meera")}
            className={`p-3 rounded-lg border text-left flex items-center gap-2.5 cursor-pointer transition-colors ${
              activeKey === "meera"
                ? "border-primary-deep bg-primary-container"
                : "border-outline bg-surface-container"
            }`}
          >
            <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-title text-label-lg shrink-0">
              MN
            </div>
            <div className="min-w-0">
              <p
                className={`font-title text-label-lg truncate ${
                  activeKey === "meera" ? "text-on-primary-container" : "text-on-surface"
                }`}
              >
                {state.patients.meera.shortName}
              </p>
              <p
                className={`font-mono text-label-sm tabular-nums ${
                  activeKey === "meera" ? "text-on-primary-container" : "text-on-surface-variant"
                }`}
              >
                Bed {state.patients.meera.bed}
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Selected Patient Clinical Summary */}
      <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-headline text-headline-md text-on-surface">
              {activePatient.name}, {activePatient.ageGender}
            </h3>
            <p className="font-mono text-label-sm text-on-surface-variant tabular-nums">
              {activePatient.id} · {activePatient.bloodGroup} · {activePatient.dayCount}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap shrink-0 ${
              activePatient.dischargeApproved
                ? "bg-success-container text-on-success-container"
                : "bg-accent-container text-on-accent-container"
            }`}
          >
            {activePatient.dischargeApproved ? "Discharge Approved" : "Pending Review"}
          </span>
        </div>
        <p className="font-body text-body-md text-on-surface-variant">
          {activePatient.historySummary}
        </p>

        <button
          type="button"
          onClick={() => toggleDischargeApproval(activeKey)}
          className="w-full py-3 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer"
        >
          {activePatient.dischargeApproved ? "Discharge Approved ✓" : "Approve Discharge"}
        </button>
      </section>

      {/* Treatment Updates & Doctor Notes */}
      <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-title-md text-on-surface">
            Doctor Notes &amp; Updates
          </h3>
          <button
            type="button"
            onClick={() => setRxModalOpen((v) => !v)}
            className="px-3 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm cursor-pointer whitespace-nowrap"
          >
            + Add Rx
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {notes.map((note) => (
            <div
              key={note.id}
              className={`p-3 rounded-sm border border-outline ${
                note.isRx ? "bg-primary-container/50" : "bg-surface-container-low"
              }`}
            >
              <p className="font-body text-label-sm text-on-surface">{note.text}</p>
              <p className="font-label text-label-sm text-on-surface-variant mt-1">
                {note.timestamp}
              </p>
            </div>
          ))}
        </div>
        <form onSubmit={handleAddNote} className="flex items-center gap-2">
          <input
            type="text"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder="Write clinical note..."
            className="flex-1 px-3.5 py-2.5 rounded-full bg-surface-container-low border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-sm cursor-pointer shrink-0"
          >
            Save
          </button>
        </form>
      </section>

      {/* Add Prescription Inline Drawer */}
      {rxModalOpen && (
        <section className="bg-primary-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-headline text-title-md text-on-primary-container">
              Create Prescription
            </h3>
            <button
              type="button"
              onClick={() => setRxModalOpen(false)}
              className="font-label text-label-sm text-on-primary-container cursor-pointer"
            >
              Close
            </button>
          </div>
          <input
            type="text"
            value={rxMed}
            onChange={(e) => setRxMed(e.target.value)}
            placeholder="Medicine name (e.g. Shelcal 500)"
            className="w-full px-3.5 py-2 rounded-sm bg-surface-container border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
          />
          <input
            type="text"
            value={rxDose}
            onChange={(e) => setRxDose(e.target.value)}
            placeholder="Dosage & duration (e.g. 1 tab daily · 10 days)"
            className="w-full px-3.5 py-2 rounded-sm bg-surface-container border border-outline font-body text-body-md text-on-surface focus:outline-none focus:border-primary-deep"
          />
          <button
            type="button"
            onClick={handleSaveRx}
            className="w-full py-2.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg cursor-pointer"
          >
            Issue Prescription
          </button>
        </section>
      )}

      {/* Patient Queries */}
      <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-2.5">
        <h3 className="font-headline text-title-md text-on-surface">Patient Query</h3>
        <p className="font-body text-label-sm text-on-surface-variant">
          {activePatient.name}: &ldquo;{activePatient.queryText}&rdquo;
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={Boolean(activePatient.queryReply)}
            onClick={() =>
              replyPatientQuery(
                activeKey,
                activeKey === "aarav"
                  ? "Replied: Yes, light walks allowed"
                  : "Replied: Yes, take your 8 PM dose"
              )
            }
            className="px-4 py-2 rounded-full bg-surface-container-low border border-outline font-label text-label-sm text-on-surface hover:bg-primary-container cursor-pointer disabled:opacity-75"
          >
            {activePatient.queryReply
              ? activePatient.queryReply
              : activeKey === "aarav"
                ? "Reply: Yes, light walks"
                : "Reply: Yes, continue tonight"}
          </button>
        </div>
      </section>
    </div>
  );
}
