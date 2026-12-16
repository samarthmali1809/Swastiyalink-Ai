import { useSwasthya } from "../context/SwasthyaContext";
import type { ScreenId } from "../types";

interface BottomNavProps {
  active: "patient-home" | "ai-chat" | "medical-records" | "profile-settings";
}

const NAV_TABS: Array<{ id: BottomNavProps["active"]; icon: string; label: string }> = [
  { id: "patient-home", icon: "home", label: "Home" },
  { id: "ai-chat", icon: "auto_awesome", label: "AI Chat" },
  { id: "medical-records", icon: "folder_shared", label: "Records" },
  { id: "profile-settings", icon: "person", label: "Profile" },
];

export function BottomNav({ active }: BottomNavProps) {
  const { navigate } = useSwasthya();

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[358px] bg-surface-container/95 backdrop-blur-md border border-outline rounded-full px-2 py-2 shadow-lg z-30 grid grid-cols-4 gap-1"
    >
      {NAV_TABS.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => navigate(tab.id as ScreenId)}
            aria-current={isActive ? "page" : undefined}
            className={`flex flex-col items-center justify-center py-1.5 rounded-full transition-colors duration-120 whitespace-nowrap shrink-0 cursor-pointer ${
              isActive
                ? "bg-primary-deep text-on-primary-deep"
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            <span
              className={`material-symbols-outlined text-title-md ${
                isActive ? "material-symbols-filled" : ""
              }`}
            >
              {tab.icon}
            </span>
            <span className="font-label text-label-sm leading-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
