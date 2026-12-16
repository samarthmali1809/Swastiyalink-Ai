import { useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { useSwasthya } from "../context/SwasthyaContext";

type FilterCategory = "all" | "lab" | "rx" | "notes";

export function MedicalRecordsScreen() {
  const { state, navigate, addMedicalRecord } = useSwasthya();
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [uploadBanner, setUploadBanner] = useState(false);

  const filteredRecords = state.records.filter(
    (rec) => filter === "all" || rec.category === filter
  );

  // Preserve chronological date grouping
  const dateGroups: string[] = [];
  filteredRecords.forEach((rec) => {
    if (!dateGroups.includes(rec.dateGroup)) {
      dateGroups.push(rec.dateGroup);
    }
  });

  const handleUpload = () => {
    const exists = state.records.some((r) => r.title === "External ECG Report");
    if (!exists) {
      addMedicalRecord(
        "External ECG Report",
        "lab",
        "External_ECG_Report.pdf · Uploaded",
        "Normal sinus rhythm · Rate 74 bpm · Verified on upload."
      );
    }
    setUploadBanner(true);
    setTimeout(() => setUploadBanner(false), 3500);
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getToneClasses = (tone: "secondary" | "primary" | "accent" | "neutral") => {
    switch (tone) {
      case "secondary":
        return "bg-secondary-container text-on-secondary-container";
      case "primary":
        return "bg-primary-container text-on-primary-container";
      case "accent":
        return "bg-accent-container text-on-accent-container";
      default:
        return "bg-surface-container-low text-on-surface-variant";
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col bg-surface">
      {/* Header */}
      <header className="px-page-margin pt-6 pb-3 flex items-center justify-between gap-3">
        <div>
          <h1 className="font-headline text-headline-lg text-on-surface">Medical Records</h1>
          <p className="font-body text-label-sm text-on-surface-variant">
            ABHA Linked · {state.patients.aarav.id}
          </p>
        </div>
        <button
          type="button"
          onClick={handleUpload}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-deep text-on-primary-deep font-label text-label-sm shadow-sm hover:opacity-95 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-label-lg">upload_file</span>
          <span>Upload</span>
        </button>
      </header>

      {/* Category Filter Chips */}
      <div className="px-page-margin pb-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[
          { id: "all" as const, label: "All" },
          { id: "lab" as const, label: "Lab Reports" },
          { id: "rx" as const, label: "Prescriptions" },
          { id: "notes" as const, label: "Doctor Notes" },
        ].map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setFilter(chip.id)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-sm cursor-pointer whitespace-nowrap ${
              filter === chip.id
                ? "bg-primary-deep text-on-primary-deep"
                : "bg-surface-container border border-outline text-on-surface"
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Date-wise Records List */}
      <main className="flex-1 px-page-margin pb-28 flex flex-col gap-4">
        {uploadBanner && (
          <div className="p-3 rounded-lg bg-primary-container text-on-primary-container font-body text-label-sm">
            New document &ldquo;External_ECG_Report.pdf&rdquo; added to your records.
          </div>
        )}

        {dateGroups.map((dateLabel) => (
          <section key={dateLabel} className="flex flex-col gap-2.5">
            <p className="font-label text-label-sm text-on-surface-variant px-1">{dateLabel}</p>
            {filteredRecords
              .filter((r) => r.dateGroup === dateLabel)
              .map((rec) => {
                const isExpanded = Boolean(expandedIds[rec.id]);
                return (
                  <article
                    key={rec.id}
                    className="bg-surface-container rounded-lg border border-outline p-gutter-md shadow-sm flex flex-col gap-2"
                  >
                    <div
                      onClick={() => rec.detail && toggleExpand(rec.id)}
                      className={`flex items-center justify-between gap-3 ${
                        rec.detail ? "cursor-pointer" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${getToneClasses(
                            rec.iconTone
                          )}`}
                        >
                          <span className="material-symbols-outlined text-title-md">{rec.icon}</span>
                        </div>
                        <div className="min-w-0">
                          <h2 className="font-title text-title-md text-on-surface truncate">
                            {rec.title}
                          </h2>
                          <p className="font-body text-label-sm text-on-surface-variant truncate">
                            {rec.subtitle}
                          </p>
                        </div>
                      </div>

                      {rec.actionRoute ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(rec.actionRoute!);
                          }}
                          className="font-label text-label-sm text-primary-deep cursor-pointer shrink-0"
                        >
                          {rec.actionLabel}
                        </button>
                      ) : rec.detail ? (
                        <span className="material-symbols-outlined text-on-surface-variant shrink-0">
                          {isExpanded ? "expand_less" : "expand_more"}
                        </span>
                      ) : null}
                    </div>

                    {rec.detail && isExpanded && (
                      <p className="font-body text-label-sm text-on-surface-variant pt-2 border-t border-outline">
                        {rec.detail}
                      </p>
                    )}
                  </article>
                );
              })}
          </section>
        ))}
      </main>

      <BottomNav active="medical-records" />
    </div>
  );
}
