import React, { createContext, useContext, useEffect, useState } from "react";
import type {
  AdmissionState,
  BillingState,
  ChatMessage,
  DoctorNote,
  MedicalRecordItem,
  PatientClinicalProfile,
  PaymentTransaction,
  PrescriptionItem,
  ScreenId,
  UserPreferences,
} from "../types";

interface SwasthyaPersistedState {
  currentScreen: ScreenId;
  activePatientKey: "aarav" | "meera";
  patients: Record<"aarav" | "meera", PatientClinicalProfile>;
  prescriptions: PrescriptionItem[];
  records: MedicalRecordItem[];
  doctorNotes: DoctorNote[];
  billing: BillingState;
  dischargeCompleted: boolean;
  admission: AdmissionState;
  preferences: UserPreferences;
  chatMessages: ChatMessage[];
}

const STORAGE_KEY = "swasthyalink_state_v1";

const DEFAULT_STATE: SwasthyaPersistedState = {
  currentScreen: "onboarding",
  activePatientKey: "aarav",
  patients: {
    aarav: {
      key: "aarav",
      name: "Aarav Sharma",
      shortName: "Aarav S.",
      ageGender: "32M",
      id: "SL-2026-4829",
      bloodGroup: "O+",
      dayCount: "Day 3",
      ward: "Ward 4B",
      bed: "4B-12",
      hospital: "Sahyadri Care Hospital · Pune",
      phone: "+91 98201 44510",
      city: "Pune",
      dischargeDate: "16 Dec",
      historySummary:
        "History: Penicillin allergy. Admitted for post-viral fever & dehydration. Morning vitals stable (98.4°F, BP 118/76).",
      dischargeApproved: true,
      queryText: "Can I resume light walking after discharge tomorrow?",
      queryReply: null,
    },
    meera: {
      key: "meera",
      name: "Meera Nair",
      shortName: "Meera Nair",
      ageGender: "45F",
      id: "SL-2026-4815",
      bloodGroup: "B+",
      dayCount: "Day 2",
      ward: "Ward 4B",
      bed: "4B-08",
      hospital: "Sahyadri Care Hospital · Pune",
      phone: "+91 98220 71402",
      city: "Pune",
      dischargeDate: "17 Dec",
      historySummary:
        "History: Mild hypertension. Admitted for observation post-migraine episode. Vitals normal (BP 124/80).",
      dischargeApproved: false,
      queryText: "Should I continue my regular blood pressure tablet tonight?",
      queryReply: null,
    },
  },
  prescriptions: [
    {
      id: "rx-1",
      name: "Augmentin 625 Duo",
      subtitle: "Amoxycillin + Clavulanic Acid · 1 Tablet",
      duration: "5 Days",
      durationTone: "primary",
      schedule: "9:00 AM & 9:00 PM · After food",
      reminderOn: true,
      status: "active",
    },
    {
      id: "rx-2",
      name: "Pan-D Capsule",
      subtitle: "Pantoprazole + Domperidone · 1 Capsule",
      duration: "7 Days",
      durationTone: "secondary",
      schedule: "7:30 AM · Empty stomach",
      reminderOn: true,
      status: "active",
    },
    {
      id: "rx-3",
      name: "Dolo 650 mg",
      subtitle: "Paracetamol · 1 Tablet SOS",
      duration: "SOS",
      durationTone: "accent",
      schedule: "Only if fever > 100°F (Max 3/day)",
      reminderOn: false,
      status: "active",
    },
    {
      id: "rx-4",
      name: "Electral ORS Sachet",
      subtitle: "14 Dec 2026 · Completed",
      duration: "Completed",
      durationTone: "primary",
      schedule: "Oral hydration",
      reminderOn: false,
      status: "history",
      date: "14 Dec 2026",
    },
    {
      id: "rx-5",
      name: "Vitamin C 500 mg",
      subtitle: "12 Nov 2026 · OPD Visit",
      duration: "Completed",
      durationTone: "primary",
      schedule: "Once daily",
      reminderOn: false,
      status: "history",
      date: "12 Nov 2026",
    },
  ],
  records: [
    {
      id: "rec-1",
      dateGroup: "16 Dec 2026",
      category: "lab",
      title: "CBC & CRP Blood Panel",
      subtitle: "Sahyadri Diagnostics · Normal",
      detail: "Hemoglobin: 14.2 g/dL · WBC: 7,400 /µL · CRP: 3.1 mg/L (Improving).",
      icon: "science",
      iconTone: "secondary",
    },
    {
      id: "rec-2",
      dateGroup: "15 Dec 2026",
      category: "rx",
      title: "In-Patient Prescription",
      subtitle: "Dr. Ananya Deshmukh · 3 items",
      icon: "medication",
      iconTone: "primary",
      actionRoute: "prescriptions",
      actionLabel: "Open",
    },
    {
      id: "rec-3",
      dateGroup: "15 Dec 2026",
      category: "notes",
      title: "Ward Round Progress Note",
      subtitle: "Fever subsided; oral diet resumed",
      detail: "Patient afebrile for 24 hrs. Hydration stable. Planned for discharge review.",
      icon: "clinical_notes",
      iconTone: "accent",
    },
    {
      id: "rec-4",
      dateGroup: "14 Dec 2026",
      category: "lab",
      title: "Admission & Aadhaar KYC",
      subtitle: "Verified PDF · Star Health Linked",
      icon: "description",
      iconTone: "neutral",
    },
  ],
  doctorNotes: [
    {
      id: "note-1",
      patientKey: "aarav",
      text: "Afebrile for 24 hrs. Continue oral hydration and complete 5-day Augmentin course.",
      timestamp: "16 Dec · 09:15 AM",
    },
    {
      id: "note-2",
      patientKey: "meera",
      text: "Neurological vitals stable. Continue hydration and monitor BP every 4 hours.",
      timestamp: "16 Dec · 08:45 AM",
    },
  ],
  billing: {
    invoiceId: "INV-4829",
    totalBill: 68450,
    insuranceCovered: 50000,
    paidAmount: 10000,
    pendingBalance: 8450,
    policyName: "Star Health Comprehensive",
    policyNumber: "POL-SH-884120",
    claimUploaded: false,
    paymentCompleted: false,
    receiptId: "SL-PAY-2026-9941",
    lastPaymentMethod: "UPI",
    transactions: [
      {
        id: "txn-1",
        title: "Admission Advance (UPI)",
        subtitle: "14 Dec 2026 · TXN90124",
        amount: 10000,
      },
      {
        id: "txn-2",
        title: "Star Health Cashless",
        subtitle: "15 Dec 2026 · CLM-8841",
        amount: 50000,
        highlight: true,
      },
    ],
  },
  dischargeCompleted: false,
  admission: {
    fullName: "Aarav Sharma",
    age: "32",
    gender: "Male",
    emergencyContact: "Priya Sharma · +91 98201 44519",
    allergies: ["Penicillin"],
    symptoms:
      "Persistent high fever for 3 days with mild dehydration; advised observation by Dr. Ananya Deshmukh.",
    aadhaarUploaded: "Aadhaar_Aarav.pdf",
    insuranceUploaded: null,
    department: "General Medicine",
    doctor: "Dr. Ananya Deshmukh",
    ward: "Ward 4B",
    roomType: "Single Private Room (₹4,500/day)",
    admissionDate: "2026-12-14",
    consentAccepted: true,
    confirmed: false,
  },
  preferences: {
    medicineAlerts: true,
    shareAbha: true,
    language: "English",
  },
  chatMessages: [
    {
      id: "msg-welcome",
      sender: "ai",
      text: "Namaste Aarav. I can help explain your active prescriptions, lab reports, admission status, or connect you with Dr. Ananya Deshmukh. How can I assist you?",
      timestamp: "9:41 AM",
    },
  ],
};

interface SwasthyaContextValue {
  state: SwasthyaPersistedState;
  navigate: (screen: ScreenId) => void;
  goBack: (fallback?: ScreenId) => void;
  setActivePatientKey: (key: "aarav" | "meera") => void;
  registerPatient: (name: string, age: string, bloodGroup: string, phone: string) => void;
  updateAdmission: (patch: Partial<AdmissionState>) => void;
  confirmAdmission: () => void;
  togglePrescriptionReminder: (id: string) => void;
  addPrescription: (name: string, dosage: string) => void;
  toggleDischargeApproval: (patientKey: "aarav" | "meera") => void;
  addDoctorNote: (patientKey: "aarav" | "meera", text: string) => void;
  replyPatientQuery: (patientKey: "aarav" | "meera", reply: string) => void;
  payPendingBalance: (method: string) => void;
  uploadClaimDocument: () => void;
  completeDischarge: () => void;
  addMedicalRecord: (title: string, category: "lab" | "rx" | "notes", subtitle: string, detail?: string) => void;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  appendChatMessage: (msg: ChatMessage) => void;
  resetDemoState: () => void;
}

const SwasthyaContext = createContext<SwasthyaContextValue | null>(null);

function loadInitialState(): SwasthyaPersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<SwasthyaPersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      patients: {
        ...DEFAULT_STATE.patients,
        ...(parsed.patients ?? {}),
      },
      billing: {
        ...DEFAULT_STATE.billing,
        ...(parsed.billing ?? {}),
      },
      admission: {
        ...DEFAULT_STATE.admission,
        ...(parsed.admission ?? {}),
      },
      preferences: {
        ...DEFAULT_STATE.preferences,
        ...(parsed.preferences ?? {}),
      },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function SwasthyaProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SwasthyaPersistedState>(loadInitialState);
  const [historyStack, setHistoryStack] = useState<ScreenId[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigate = (screen: ScreenId) => {
    setState((prev) => {
      if (prev.currentScreen !== screen) {
        setHistoryStack((h) => [...h.slice(-15), prev.currentScreen]);
      }
      return { ...prev, currentScreen: screen };
    });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const goBack = (fallback: ScreenId = "patient-home") => {
    setHistoryStack((prev) => {
      const copy = [...prev];
      const target = copy.pop() ?? fallback;
      setState((s) => ({ ...s, currentScreen: target }));
      return copy;
    });
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  const setActivePatientKey = (key: "aarav" | "meera") => {
    setState((prev) => ({ ...prev, activePatientKey: key }));
  };

  const registerPatient = (name: string, age: string, bloodGroup: string, phone: string) => {
    const cleanName = name.trim() || "Aarav Sharma";
    const cleanAge = age.trim() || "32";
    const shortName = cleanName.split(" ")[0] + (cleanName.split(" ")[1] ? ` ${cleanName.split(" ")[1][0]}.` : "");
    setState((prev) => ({
      ...prev,
      patients: {
        ...prev.patients,
        aarav: {
          ...prev.patients.aarav,
          name: cleanName,
          shortName,
          ageGender: `${cleanAge}Y`,
          bloodGroup: bloodGroup || "O+",
          phone: phone || "+91 98201 44510",
        },
      },
      admission: {
        ...prev.admission,
        fullName: cleanName,
        age: cleanAge,
      },
      currentScreen: "patient-home",
    }));
  };

  const updateAdmission = (patch: Partial<AdmissionState>) => {
    setState((prev) => ({
      ...prev,
      admission: { ...prev.admission, ...patch },
    }));
  };

  const confirmAdmission = () => {
    setState((prev) => ({
      ...prev,
      admission: { ...prev.admission, confirmed: true },
      patients: {
        ...prev.patients,
        aarav: {
          ...prev.patients.aarav,
          name: prev.admission.fullName || prev.patients.aarav.name,
          ward: prev.admission.ward || prev.patients.aarav.ward,
        },
      },
    }));
  };

  const togglePrescriptionReminder = (id: string) => {
    setState((prev) => ({
      ...prev,
      prescriptions: prev.prescriptions.map((rx) =>
        rx.id === id ? { ...rx, reminderOn: !rx.reminderOn } : rx
      ),
    }));
  };

  const addPrescription = (name: string, dosage: string) => {
    const cleanName = name.trim();
    if (!cleanName) return;
    const cleanDose = dosage.trim() || "As directed";
    const newRx: PrescriptionItem = {
      id: `rx-${Date.now()}`,
      name: cleanName,
      subtitle: `${cleanDose} · Added by Dr. Ananya`,
      duration: "New Rx",
      durationTone: "primary",
      schedule: cleanDose,
      reminderOn: true,
      status: "active",
    };
    const newNote: DoctorNote = {
      id: `note-${Date.now()}`,
      patientKey: state.activePatientKey,
      text: `Rx Issued: ${cleanName} — ${cleanDose}`,
      timestamp: "Just now",
      isRx: true,
    };
    setState((prev) => ({
      ...prev,
      prescriptions: [newRx, ...prev.prescriptions],
      doctorNotes: [newNote, ...prev.doctorNotes],
    }));
  };

  const toggleDischargeApproval = (patientKey: "aarav" | "meera") => {
    setState((prev) => ({
      ...prev,
      patients: {
        ...prev.patients,
        [patientKey]: {
          ...prev.patients[patientKey],
          dischargeApproved: !prev.patients[patientKey].dischargeApproved,
        },
      },
    }));
  };

  const addDoctorNote = (patientKey: "aarav" | "meera", text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const note: DoctorNote = {
      id: `note-${Date.now()}`,
      patientKey,
      text: clean,
      timestamp: "Just now",
    };
    setState((prev) => ({
      ...prev,
      doctorNotes: [note, ...prev.doctorNotes],
    }));
  };

  const replyPatientQuery = (patientKey: "aarav" | "meera", reply: string) => {
    setState((prev) => ({
      ...prev,
      patients: {
        ...prev.patients,
        [patientKey]: {
          ...prev.patients[patientKey],
          queryReply: reply,
        },
      },
    }));
  };

  const payPendingBalance = (method: string) => {
    setState((prev) => {
      if (prev.billing.pendingBalance <= 0) {
        return { ...prev, billing: { ...prev.billing, paymentCompleted: true } };
      }
      const paidNow = prev.billing.pendingBalance;
      const newTxn: PaymentTransaction = {
        id: `txn-${Date.now()}`,
        title: `Final Settlement (${method.split(" ")[0]})`,
        subtitle: `16 Dec 2026 · ${prev.billing.receiptId}`,
        amount: paidNow,
      };
      return {
        ...prev,
        billing: {
          ...prev.billing,
          paidAmount: prev.billing.paidAmount + paidNow,
          pendingBalance: 0,
          paymentCompleted: true,
          lastPaymentMethod: method.split(" ")[0],
          transactions: [newTxn, ...prev.billing.transactions],
        },
      };
    });
  };

  const uploadClaimDocument = () => {
    setState((prev) => ({
      ...prev,
      billing: { ...prev.billing, claimUploaded: true },
    }));
  };

  const completeDischarge = () => {
    setState((prev) => ({ ...prev, dischargeCompleted: true }));
  };

  const addMedicalRecord = (
    title: string,
    category: "lab" | "rx" | "notes",
    subtitle: string,
    detail?: string
  ) => {
    const newRec: MedicalRecordItem = {
      id: `rec-${Date.now()}`,
      dateGroup: "16 Dec 2026",
      category,
      title,
      subtitle,
      detail,
      icon: category === "rx" ? "medication" : category === "notes" ? "clinical_notes" : "science",
      iconTone: category === "rx" ? "primary" : category === "notes" ? "accent" : "secondary",
    };
    setState((prev) => ({
      ...prev,
      records: [newRec, ...prev.records],
    }));
  };

  const updatePreferences = (patch: Partial<UserPreferences>) => {
    setState((prev) => ({
      ...prev,
      preferences: { ...prev.preferences, ...patch },
    }));
  };

  const appendChatMessage = (msg: ChatMessage) => {
    setState((prev) => ({
      ...prev,
      chatMessages: [...prev.chatMessages, msg],
    }));
  };

  const resetDemoState = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    setHistoryStack([]);
  };

  return (
    <SwasthyaContext.Provider
      value={{
        state,
        navigate,
        goBack,
        setActivePatientKey,
        registerPatient,
        updateAdmission,
        confirmAdmission,
        togglePrescriptionReminder,
        addPrescription,
        toggleDischargeApproval,
        addDoctorNote,
        replyPatientQuery,
        payPendingBalance,
        uploadClaimDocument,
        completeDischarge,
        addMedicalRecord,
        updatePreferences,
        appendChatMessage,
        resetDemoState,
      }}
    >
      {children}
    </SwasthyaContext.Provider>
  );
}

export function useSwasthya() {
  const ctx = useContext(SwasthyaContext);
  if (!ctx) {
    throw new Error("useSwasthya must be used inside SwasthyaProvider");
  }
  return ctx;
}
