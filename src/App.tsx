import { SwasthyaProvider, useSwasthya } from "./context/SwasthyaContext";
import { AiVoiceAssistantScreen } from "./screens/AiVoiceAssistantScreen";
import { AuthScreen } from "./screens/AuthScreen";
import { BillsInsuranceScreen } from "./screens/BillsInsuranceScreen";
import { DigitalAdmissionScreen } from "./screens/DigitalAdmissionScreen";
import { DigitalDischargeScreen } from "./screens/DigitalDischargeScreen";
import { DigitalPrescriptionsScreen } from "./screens/DigitalPrescriptionsScreen";
import { DoctorDashboardScreen } from "./screens/DoctorDashboardScreen";
import { MedicalRecordsScreen } from "./screens/MedicalRecordsScreen";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { PatientHomeScreen } from "./screens/PatientHomeScreen";
import { ProfileSettingsScreen } from "./screens/ProfileSettingsScreen";
import { SwasthyaChatScreen } from "./screens/SwasthyaChatScreen";

function ScreenRouter() {
  const { state } = useSwasthya();

  switch (state.currentScreen) {
    case "onboarding":
      return <OnboardingScreen />;
    case "auth":
      return <AuthScreen />;
    case "patient-home":
      return <PatientHomeScreen />;
    case "digital-admission":
      return <DigitalAdmissionScreen />;
    case "ai-chat":
      return <SwasthyaChatScreen />;
    case "ai-voice":
      return <AiVoiceAssistantScreen />;
    case "doctor-dashboard":
      return <DoctorDashboardScreen />;
    case "prescriptions":
      return <DigitalPrescriptionsScreen />;
    case "bills-insurance":
      return <BillsInsuranceScreen />;
    case "digital-discharge":
      return <DigitalDischargeScreen />;
    case "medical-records":
      return <MedicalRecordsScreen />;
    case "profile-settings":
      return <ProfileSettingsScreen />;
    default:
      return <OnboardingScreen />;
  }
}

export default function App() {
  return (
    <SwasthyaProvider>
      <div className="min-h-screen bg-surface-container-low">
        <div className="min-h-screen max-w-[390px] mx-auto bg-surface md:border-x md:border-outline md:shadow-sm">
          <ScreenRouter />
        </div>
      </div>
    </SwasthyaProvider>
  );
}
