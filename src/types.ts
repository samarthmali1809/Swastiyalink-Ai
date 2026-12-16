export type ScreenId =
  | "onboarding"
  | "auth"
  | "patient-home"
  | "digital-admission"
  | "ai-chat"
  | "ai-voice"
  | "doctor-dashboard"
  | "prescriptions"
  | "bills-insurance"
  | "digital-discharge"
  | "medical-records"
  | "profile-settings";

export const STITCH_IMAGES = {
  onboardingPaperless:
    "https://lh3.googleusercontent.com/aida/ALJJyrBAkRkWO0l1rnrppVa7JhQfo-v9Hzhc53wkCqBJTYtq6YEgIAMBcaL-SG2PtptqD601uw2N-JNwj1kYmMRI9XBcLMnDueo9nuQORtzilkBT3sJhiMQ1VMH1UhXWTquvmKjwQadFCNpoh1U7UtMUIHVzsY_igZUYS7OoVv3A8WtIOn2DX7ARqTqvKo6pzkikXAe5pWCu9-jouGeimEz9ymhyQljuXXd-4P1Sq2B9lhpCsVZmRqBKCqRL3dynHJ9d",
  onboardingAi:
    "https://lh3.googleusercontent.com/aida/ALJJyrBUBJ8YcqDH_QQKdDKNbeOeJOX09NJThmBlRIwwMVDvDnoluRJqQece8S5x14-3HHC_xxGYrOPFA_ckm0XIBO0o4cgHeoSuDOcpoj-zc4friM14TXa6_K3vRBkTUci7ypYkU5AYiBn69BEVZ6Fq9WGsm4svrWxiyji5Baq4QZoBd0uMrYXTSyW7J0iCGpD0TQX4YvywGmdAS8W1HfOSTp0zQfI8BVKeKRBYoA6LZlliwrLZ67BCtA",
  patientAarav:
    "https://lh3.googleusercontent.com/aida/ALJJyrAemEY3utQcntq6qcKdbr0GSumlZkCJe0lcS97THnK-IC2dmNhRdpdv-VqrUAzeqmj3AUh8I4PBp-LV8VoP_OMzjoFn6sqv7RunXmGEec-K-Jo8XimD9HiFwmmIREfmbQGt87qJi2kLf3y4rfSWcN2Oxr0839pVz817CFsYRQz2eFD9-gDN7eGCdUve0nrKsx8-MJQLDqITfRJlFrXjF5tgUpOQWM0z7_jXbLjvrPanNVnuwGmdgQ",
  doctorAnanya:
    "https://lh3.googleusercontent.com/aida/ALJJyrD70BpFx-_l6NGYYsNEpJzgQ3Q4YbaPqXVEAjN3ZLJT6w7gA3pN6d5Gb1kcUoeeiqpjYilrDhBfJsU3e9ymA0DyQAHQiwImDZFcgzrIA2oaLzzzPxS9TZVrtCy8ITsdww4ly2B5xM1UDC11cXhKm46Ss_UdTbdTYK2PI4f8AvXPxbDBfmVEDl8yipCG08J_vE4_2GZAGTXaetGrU1UpErg4l2gs2DcITZexF3FRXl5eObYN3cqk",
} as const;

export interface PrescriptionItem {
  id: string;
  name: string;
  subtitle: string;
  duration: string;
  durationTone: "primary" | "secondary" | "accent";
  schedule: string;
  reminderOn: boolean;
  status: "active" | "history";
  date?: string;
}

export interface MedicalRecordItem {
  id: string;
  dateGroup: string;
  category: "lab" | "rx" | "notes";
  title: string;
  subtitle: string;
  detail?: string;
  icon: string;
  iconTone: "secondary" | "primary" | "accent" | "neutral";
  actionRoute?: ScreenId;
  actionLabel?: string;
}

export interface DoctorNote {
  id: string;
  patientKey: "aarav" | "meera";
  text: string;
  timestamp: string;
  isRx?: boolean;
}

export interface PaymentTransaction {
  id: string;
  title: string;
  subtitle: string;
  amount: number;
  highlight?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "ai" | "user";
  text: string;
  timestamp: string;
}

export interface AdmissionState {
  fullName: string;
  age: string;
  gender: string;
  emergencyContact: string;
  allergies: string[];
  symptoms: string;
  aadhaarUploaded: string;
  insuranceUploaded: string | null;
  department: string;
  doctor: string;
  ward: string;
  roomType: string;
  admissionDate: string;
  consentAccepted: boolean;
  confirmed: boolean;
}

export interface PatientClinicalProfile {
  key: "aarav" | "meera";
  name: string;
  shortName: string;
  ageGender: string;
  id: string;
  bloodGroup: string;
  dayCount: string;
  ward: string;
  bed: string;
  hospital: string;
  phone: string;
  city: string;
  dischargeDate: string;
  historySummary: string;
  dischargeApproved: boolean;
  queryText: string;
  queryReply: string | null;
}

export interface BillingState {
  invoiceId: string;
  totalBill: number;
  insuranceCovered: number;
  paidAmount: number;
  pendingBalance: number;
  policyName: string;
  policyNumber: string;
  claimUploaded: boolean;
  paymentCompleted: boolean;
  receiptId: string;
  lastPaymentMethod: string;
  transactions: PaymentTransaction[];
}

export interface UserPreferences {
  medicineAlerts: boolean;
  shareAbha: boolean;
  language: "English" | "हिन्दी (Hindi)" | "मराठी (Marathi)";
}
