import { useEffect, useRef, useState } from "react";
import { BottomNav } from "../components/BottomNav";
import { useSwasthya } from "../context/SwasthyaContext";

const SUGGESTED_QUESTIONS = [
  "Explain my prescription.",
  "What medicines should I take?",
  "Check my admission status.",
  "Show my assigned doctor.",
  "Explain my medical report.",
  "Contact my doctor.",
];

export function SwasthyaChatScreen() {
  const { state, navigate, appendChatMessage } = useSwasthya();
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const feedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [state.chatMessages.length, isTyping]);

  const sendMessage = async (question: string) => {
    const clean = question.trim();
    if (!clean || isTyping) return;

    setErrorMsg(null);
    const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    appendChatMessage({
      id: `user-${Date.now()}`,
      sender: "user",
      text: clean,
      timestamp: nowTime,
    });

    setIsTyping(true);

    try {
      const aarav = state.patients.aarav;
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: clean,
          history: state.chatMessages.map((m) => ({
            role: m.sender === "user" ? "user" : "assistant",
            text: m.text,
          })),
          context: {
            patientName: aarav.name,
            patientId: aarav.id,
            hospital: aarav.hospital,
            ward: state.admission.ward || aarav.ward,
            bed: aarav.bed,
            bloodGroup: aarav.bloodGroup,
            assignedDoctor: "Dr. Ananya Deshmukh, MD (Internal Medicine)",
            dischargeDate: aarav.dischargeDate,
            dischargeApproved: aarav.dischargeApproved,
            prescriptions: state.prescriptions.filter((p) => p.status === "active"),
            doctorNotes: state.doctorNotes.filter((n) => n.patientKey === "aarav"),
            pendingBalance: state.billing.pendingBalance,
            totalBill: state.billing.totalBill,
            insuranceCovered: state.billing.insuranceCovered,
            paidAmount: state.billing.paidAmount,
            language: state.preferences.language,
            historySummary: aarav.historySummary,
          },
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Unable to connect to Swasthya AI.");
      }

      appendChatMessage({
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to reach Swasthya AI.");
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = input.trim();
    if (!val) return;
    setInput("");
    void sendMessage(val);
  };

  return (
    <div className="min-h-screen relative flex flex-col bg-surface">
      {/* Top iOS Chat Header */}
      <header className="px-page-margin pt-6 pb-3 bg-surface/95 backdrop-blur-md border-b border-outline flex items-center justify-between gap-3 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-primary-deep text-on-primary-deep flex items-center justify-center shadow-sm shrink-0">
            <span className="material-symbols-outlined text-title-md">auto_awesome</span>
          </div>
          <div>
            <h1 className="font-headline text-title-md text-on-surface">Swasthya AI</h1>
            <p className="font-body text-label-sm text-on-surface-variant">
              Care Companion · {state.preferences.language.split(" ")[0]}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate("ai-voice")}
          aria-label="Switch to Voice Mode"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm shadow-sm hover:opacity-90 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-label-lg">graphic_eq</span>
          <span>Voice</span>
        </button>
      </header>

      {/* Medical Guidance Disclaimer */}
      <div className="mx-page-margin mt-3 px-3.5 py-2 rounded-lg bg-accent-container/70 border border-outline flex items-center gap-2">
        <span className="material-symbols-outlined text-on-accent-container text-label-lg shrink-0">
          info
        </span>
        <p className="font-body text-label-sm text-on-accent-container">
          AI guidance explains your hospital records. Always follow Dr. Ananya Deshmukh&apos;s
          clinical advice.
        </p>
      </div>

      {/* Chat Messages Area */}
      <main
        ref={feedRef}
        className="flex-1 px-page-margin py-4 pb-52 flex flex-col gap-3.5 overflow-y-auto"
      >
        {state.chatMessages.map((msg, idx) =>
          msg.sender === "user" ? (
            <div key={msg.id} className="flex flex-col items-end gap-1 self-end max-w-[82%]">
              <div className="bg-primary-deep text-on-primary-deep rounded-md rounded-br-sm px-4 py-3 shadow-sm">
                <p className="font-body text-body-md text-pretty">{msg.text}</p>
              </div>
              <span className="font-body text-label-sm text-on-surface-variant px-1">
                {msg.timestamp}
              </span>
            </div>
          ) : (
            <div key={msg.id} className="flex items-end gap-2 max-w-[85%]">
              <div className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-label-sm">auto_awesome</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="bg-surface-container border border-outline rounded-md rounded-bl-sm px-4 py-3 shadow-sm">
                  <p className="font-body text-body-md text-on-surface text-pretty whitespace-pre-line">
                    {msg.text}
                  </p>
                  {idx > 0 && (
                    <p className="font-label text-label-sm text-on-surface-variant mt-1.5 pt-1.5 border-t border-outline">
                      Swasthya AI Guidance · Not a medical diagnosis
                    </p>
                  )}
                </div>
                <span className="font-body text-label-sm text-on-surface-variant px-1">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          )
        )}

        {isTyping && (
          <div className="flex items-end gap-2 max-w-[70%]">
            <div className="w-7 h-7 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-label-sm">auto_awesome</span>
            </div>
            <div className="bg-surface-container border border-outline rounded-md rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary-deep typing-dot-1" />
              <span className="w-2 h-2 rounded-full bg-primary-deep typing-dot-2" />
              <span className="w-2 h-2 rounded-full bg-primary-deep typing-dot-3" />
            </div>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="px-4 py-3 rounded-lg bg-error-container text-on-error-container font-body text-label-sm border border-outline"
          >
            {errorMsg}
          </div>
        )}
      </main>

      {/* Suggested Question Bubbles + Composer */}
      <div className="fixed bottom-[84px] left-1/2 -translate-x-1/2 w-full max-w-[390px] px-page-margin pt-2 pb-2 bg-surface/95 backdrop-blur-md border-t border-outline flex flex-col gap-2.5 z-20">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void sendMessage(q)}
              disabled={isTyping}
              className="shrink-0 px-3.5 py-1.5 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface hover:bg-primary-container cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 bg-surface-container border border-outline rounded-full p-1.5 shadow-sm"
        >
          <button
            type="button"
            onClick={() => navigate("ai-voice")}
            aria-label="Voice Assistant"
            className="w-9 h-9 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0 hover:bg-primary-container hover:text-on-primary-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md">mic</span>
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Swasthya AI..."
            className="flex-1 bg-transparent border-0 text-on-surface font-body text-body-md placeholder:text-warm-grey focus:outline-none focus:ring-0 px-1 py-1.5"
          />
          <button
            type="submit"
            disabled={isTyping || !input.trim()}
            aria-label="Send message"
            className="w-9 h-9 rounded-full bg-primary-deep text-on-primary-deep flex items-center justify-center shrink-0 hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer disabled:opacity-40"
          >
            <span className="material-symbols-outlined text-title-md">arrow_upward</span>
          </button>
        </form>
      </div>

      <BottomNav active="ai-chat" />
    </div>
  );
}
