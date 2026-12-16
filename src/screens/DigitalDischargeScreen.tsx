import { useState } from "react";
import { useSwasthya } from "../context/SwasthyaContext";

export function DigitalDischargeScreen() {
  const { state, navigate, completeDischarge } = useSwasthya();
  const [showToast, setShowToast] = useState(false);

  const patient = state.patients.aarav;
  const bill = state.billing;
  const settledAmount = bill.insuranceCovered + bill.paidAmount;

  const handleDownload = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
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
        <h1 className="font-headline text-title-md text-on-surface">Digital Discharge</h1>
        <button
          type="button"
          onClick={handleDownload}
          aria-label="Download Discharge Documents"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline text-on-surface shadow-sm hover:bg-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md">download</span>
        </button>
      </header>

      {showToast && (
        <div className="px-4 py-2.5 rounded-lg bg-primary-container text-on-primary-container font-body text-label-sm">
          Discharge Summary &amp; Final Invoice PDF ready (simulated).
        </div>
      )}

      {/* Approval Status Banner */}
      <section
        className={`rounded-lg border border-outline p-gutter-md shadow-sm flex items-center gap-3 ${
          patient.dischargeApproved ? "bg-primary-container" : "bg-accent-container"
        }`}
      >
        <div className="w-11 h-11 rounded-full bg-primary-deep text-on-primary-deep flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-title-md">
            {patient.dischargeApproved ? "verified" : "schedule"}
          </span>
        </div>
        <div>
          <p
            className={`font-title text-title-md ${
              patient.dischargeApproved ? "text-on-primary-container" : "text-on-accent-container"
            }`}
          >
            {patient.dischargeApproved ? "Discharge Approved" : "Awaiting Doctor Sign-Off"}
          </p>
          <p
            className={`font-body text-label-sm ${
              patient.dischargeApproved ? "text-on-primary-container" : "text-on-accent-container"
            }`}
          >
            {patient.dischargeApproved
              ? "Signed by Dr. Ananya Deshmukh · 16 Dec 2026"
              : "Dr. Ananya Deshmukh will finalize during morning round"}
          </p>
        </div>
      </section>

      {/* Final Invoice & Insurance Settlement */}
      <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-title-md text-on-surface">Final Settlement</h2>
          <button
            type="button"
            onClick={() => navigate("bills-insurance")}
            className="font-label text-label-sm text-primary-deep cursor-pointer"
          >
            View Bill
          </button>
        </div>
        <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
          <span>Total Hospital Invoice</span>
          <span className="font-mono tabular-nums text-on-surface">
            ₹{bill.totalBill.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex items-center justify-between font-body text-body-md text-on-surface-variant">
          <span>Star Health Cashless + Paid</span>
          <span className="font-mono tabular-nums text-primary-deep">
            - ₹{settledAmount.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-outline font-title text-title-md text-on-surface">
          <span>Net Payable</span>
          <span className="font-mono tabular-nums">
            ₹{bill.pendingBalance.toLocaleString("en-IN")}
          </span>
        </div>
      </section>

      {/* Doctor's Instructions & Discharge Summary */}
      <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
        <h2 className="font-headline text-title-md text-on-surface">Doctor&apos;s Instructions</h2>
        <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant list-disc pl-5">
          <li>Drink 2.5–3 litres of fluids daily for the next 7 days.</li>
          <li>Complete the remaining 3 days of Augmentin 625 Duo after meals.</li>
          <li>Avoid strenuous exercise for 1 week; light indoor walks are fine.</li>
        </ul>
        <div className="p-3 rounded-sm bg-surface-container-low border border-outline flex items-center justify-between">
          <div>
            <p className="font-label text-label-sm text-on-surface-variant">
              Follow-up Appointment
            </p>
            <p className="font-title text-label-lg text-on-surface">23 Dec 2026 · 11:00 AM</p>
          </div>
          <span className="material-symbols-outlined text-primary-deep">event_available</span>
        </div>
      </section>

      {/* Confirm Discharge Workflow */}
      <footer className="mt-auto pt-2 flex flex-col gap-3">
        {!state.dischargeCompleted ? (
          <button
            type="button"
            onClick={completeDischarge}
            className="w-full py-3.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer"
          >
            Confirm &amp; Complete Discharge
          </button>
        ) : (
          <div className="p-4 rounded-lg bg-success-container text-on-success-container text-center font-title text-label-lg">
            Digital Gate Pass Issued · Safe Travels Home, {patient.name.split(" ")[0]}!
          </div>
        )}
      </footer>
    </div>
  );
}
