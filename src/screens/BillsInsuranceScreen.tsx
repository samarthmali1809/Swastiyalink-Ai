import { useState } from "react";
import { useSwasthya } from "../context/SwasthyaContext";

export function BillsInsuranceScreen() {
  const { state, navigate, payPendingBalance, uploadClaimDocument } = useSwasthya();
  const [paySheetOpen, setPaySheetOpen] = useState(false);
  const [payMethod, setPayMethod] = useState("UPI (GPay / PhonePe / BHIM)");
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);

  const bill = state.billing;

  const formatInr = (val: number) => `₹${val.toLocaleString("en-IN")}`;

  const handleConfirmPayment = () => {
    payPendingBalance(payMethod);
    setPaySheetOpen(false);
    setShowSuccessScreen(true);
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
        <h1 className="font-headline text-title-md text-on-surface">Bills &amp; Insurance</h1>
        <span className="px-3 py-1 rounded-full bg-surface-container border border-outline font-mono text-label-sm text-on-surface-variant tabular-nums">
          {bill.invoiceId}
        </span>
      </header>

      {showSuccessScreen ? (
        <section className="bg-surface-container rounded-lg border border-outline p-gutter-lg shadow-sm flex flex-col items-center text-center gap-4 my-auto">
          <div className="w-16 h-16 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
            <span className="material-symbols-outlined text-headline-lg">check_circle</span>
          </div>
          <div>
            <h2 className="font-headline text-headline-lg text-on-surface">Payment Successful</h2>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              ₹8,450 settled via {bill.lastPaymentMethod}. Your hospital account balance is now ₹0.
            </p>
          </div>
          <div className="w-full bg-surface-container-low rounded-lg p-3.5 border border-outline font-mono text-label-sm text-on-surface tabular-nums">
            Receipt: {bill.receiptId}
          </div>
          <button
            type="button"
            onClick={() => navigate("digital-discharge")}
            className="w-full py-3.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm cursor-pointer"
          >
            Proceed to Digital Discharge
          </button>
        </section>
      ) : (
        <main className="flex flex-col gap-4">
          {/* Total Bill & Pending Summary Card */}
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">Pending Balance</p>
                <p className="font-display text-display-lg-mobile text-on-surface tabular-nums mt-0.5">
                  {formatInr(bill.pendingBalance)}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full font-label text-label-sm ${
                  bill.pendingBalance === 0
                    ? "bg-success-container text-on-success-container"
                    : "bg-accent-container text-on-accent-container"
                }`}
              >
                {bill.pendingBalance === 0 ? "Settled" : "Due Today"}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-outline">
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">Total Bill</p>
                <p className="font-title text-label-lg text-on-surface tabular-nums">
                  {formatInr(bill.totalBill)}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">Insurance</p>
                <p className="font-title text-label-lg text-primary-deep tabular-nums">
                  {formatInr(bill.insuranceCovered)}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm text-on-surface-variant">Paid</p>
                <p className="font-title text-label-lg text-on-surface tabular-nums">
                  {formatInr(bill.paidAmount)}
                </p>
              </div>
            </div>

            {bill.pendingBalance > 0 && (
              <button
                type="button"
                onClick={() => setPaySheetOpen(true)}
                className="w-full mt-1 py-3.5 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer"
              >
                Pay {formatInr(bill.pendingBalance)} Now
              </button>
            )}
          </section>

          {/* Simulated Payment Sheet */}
          {paySheetOpen && (
            <section className="bg-primary-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-title-md text-on-primary-container">
                  Select Payment Method
                </h2>
                <button
                  type="button"
                  onClick={() => setPaySheetOpen(false)}
                  className="font-label text-label-sm text-on-primary-container cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {["UPI (GPay / PhonePe / BHIM)", "Credit / Debit Card"].map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-3 p-3 rounded-sm bg-surface-container border border-outline cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="paymode"
                      checked={payMethod === option}
                      onChange={() => setPayMethod(option)}
                      className="text-primary-deep focus:ring-primary-deep"
                    />
                    <span className="font-title text-label-lg text-on-surface">{option}</span>
                  </label>
                ))}
              </div>
              <button
                type="button"
                onClick={handleConfirmPayment}
                className="w-full py-3 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-lg shadow-sm cursor-pointer"
              >
                Confirm {formatInr(bill.pendingBalance)} Payment
              </button>
            </section>
          )}

          {/* Insurance & Claim Tracking */}
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-title-md text-on-surface">{bill.policyName}</h2>
                <p className="font-mono text-label-sm text-on-surface-variant">
                  Policy: {bill.policyNumber}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm shrink-0">
                Approved
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
              <div className="h-full bg-primary-deep rounded-full" style={{ width: "85%" }} />
            </div>
            <p className="font-body text-label-sm text-on-surface-variant">
              Cashless pre-authorization of ₹50,000 settled directly with Sahyadri Care Hospital.
            </p>
            <button
              type="button"
              onClick={uploadClaimDocument}
              className="w-full py-2.5 rounded-full bg-surface-container-low border border-outline font-label text-label-sm text-on-surface hover:bg-primary-container cursor-pointer"
            >
              {bill.claimUploaded
                ? "Claim Receipt Uploaded ✓"
                : "Upload Additional Claim Document"}
            </button>
          </section>

          {/* Payment History */}
          <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3">
            <h2 className="font-headline text-title-md text-on-surface">Payment History</h2>
            <div className="flex flex-col gap-2">
              {bill.transactions.map((txn, idx) => (
                <div
                  key={txn.id}
                  className={`flex items-center justify-between py-2 ${
                    idx < bill.transactions.length - 1 ? "border-b border-outline" : ""
                  }`}
                >
                  <div>
                    <p className="font-title text-label-lg text-on-surface">{txn.title}</p>
                    <p className="font-body text-label-sm text-on-surface-variant">
                      {txn.subtitle}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-label-lg tabular-nums ${
                      txn.highlight ? "text-primary-deep" : "text-on-surface"
                    }`}
                  >
                    {formatInr(txn.amount)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
