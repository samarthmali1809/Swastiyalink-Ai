import { AvatarOrImage } from "../components/AvatarOrImage";
import { BottomNav } from "../components/BottomNav";
import { useSwasthya } from "../context/SwasthyaContext";
import { STITCH_IMAGES } from "../types";
import type { UserPreferences } from "../types";

export function ProfileSettingsScreen() {
  const { state, navigate, updatePreferences, resetDemoState } = useSwasthya();
  const patient = state.patients.aarav;
  const prefs = state.preferences;

  return (
    <div className="min-h-screen relative flex flex-col bg-surface">
      {/* Profile Identity Header */}
      <header className="px-page-margin pt-6 pb-4 flex items-center gap-4">
        <AvatarOrImage
          src={STITCH_IMAGES.patientAarav}
          alt={patient.name}
          fallbackText="AS"
          className="w-16 h-16 rounded-full object-cover border border-outline shadow-sm shrink-0"
        />
        <div>
          <h1 className="font-headline text-headline-md text-on-surface">{patient.name}</h1>
          <p className="font-mono text-label-sm text-on-surface-variant tabular-nums">
            Patient ID: {patient.id}
          </p>
          <p className="font-body text-label-sm text-on-surface-variant">
            {patient.phone} · {patient.city}
          </p>
        </div>
      </header>

      {/* Settings Sections */}
      <main className="flex-1 px-page-margin pb-28 flex flex-col gap-4">
        {/* Emergency Contact */}
        <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-accent-container text-on-accent-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md">emergency</span>
            </div>
            <div>
              <p className="font-label text-label-sm text-on-surface-variant">Emergency Contact</p>
              <p className="font-title text-title-md text-on-surface">Priya Sharma (Spouse)</p>
              <p className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                +91 98201 44519
              </p>
            </div>
          </div>
        </section>

        {/* Notifications & Privacy Toggles */}
        <section className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-3.5">
          <h2 className="font-headline text-title-md text-on-surface">Preferences</h2>

          <label className="flex items-center justify-between cursor-pointer">
            <div>
              <p className="font-title text-label-lg text-on-surface">
                Medicine &amp; Round Alerts
              </p>
              <p className="font-body text-label-sm text-on-surface-variant">
                Push reminders for dosages
              </p>
            </div>
            <input
              type="checkbox"
              checked={prefs.medicineAlerts}
              onChange={(e) => updatePreferences({ medicineAlerts: e.target.checked })}
              className="w-5 h-5 rounded text-primary-deep focus:ring-primary-deep"
            />
          </label>

          <label className="flex items-center justify-between pt-3 border-t border-outline cursor-pointer">
            <div>
              <p className="font-title text-label-lg text-on-surface">
                Share ABHA with Hospital
              </p>
              <p className="font-body text-label-sm text-on-surface-variant">
                Allow paperless lab sync
              </p>
            </div>
            <input
              type="checkbox"
              checked={prefs.shareAbha}
              onChange={(e) => updatePreferences({ shareAbha: e.target.checked })}
              className="w-5 h-5 rounded text-primary-deep focus:ring-primary-deep"
            />
          </label>

          <div className="flex items-center justify-between pt-3 border-t border-outline gap-2">
            <div>
              <p className="font-title text-label-lg text-on-surface">Language</p>
              <p className="font-body text-label-sm text-on-surface-variant">
                App &amp; Swasthya AI voice
              </p>
            </div>
            <select
              value={prefs.language}
              onChange={(e) =>
                updatePreferences({
                  language: e.target.value as UserPreferences["language"],
                })
              }
              className="px-3 py-1.5 rounded-full bg-surface-container-low border border-outline font-label text-label-sm text-on-surface focus:outline-none focus:border-primary-deep"
            >
              <option value="English">English</option>
              <option value="हिन्दी (Hindi)">हिन्दी (Hindi)</option>
              <option value="मराठी (Marathi)">मराठी (Marathi)</option>
            </select>
          </div>
        </section>

        {/* Logout */}
        <button
          type="button"
          onClick={() => navigate("auth")}
          className="w-full py-3.5 rounded-full bg-error-container text-on-error-container font-label text-label-lg flex items-center justify-center gap-2 hover:opacity-90 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md">logout</span>
          <span>Sign Out</span>
        </button>

        <button
          type="button"
          onClick={resetDemoState}
          className="w-full py-2.5 rounded-full bg-surface-container border border-outline text-on-surface-variant font-label text-label-sm hover:bg-surface-container-low cursor-pointer"
        >
          Reset Demo Data
        </button>
      </main>

      <BottomNav active="profile-settings" />
    </div>
  );
}
