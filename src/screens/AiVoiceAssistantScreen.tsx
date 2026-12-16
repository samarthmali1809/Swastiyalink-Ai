import { useEffect, useRef, useState } from "react";
import { useSwasthya } from "../context/SwasthyaContext";

type VoiceState = "listening" | "processing" | "speaking";

export function AiVoiceAssistantScreen() {
  const { state, navigate } = useSwasthya();
  const [voiceState, setVoiceState] = useState<VoiceState>("listening");
  const [heading, setHeading] = useState("Listening to you...");
  const [transcript, setTranscript] = useState(
    '"When should I take my evening Augmentin tablet?"'
  );
  const [isRecording, setIsRecording] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (recorderRef.current && recorderRef.current.state !== "inactive") {
        recorderRef.current.stop();
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const buildPatientContext = () => {
    const aarav = state.patients.aarav;
    return {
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
    };
  };

  const processVoiceQuery = async (payload: {
    audioBase64?: string;
    mimeType?: string;
    transcript?: string;
  }) => {
    setErrorMsg(null);
    setVoiceState("processing");
    setHeading("Checking your prescription...");
    setTranscript("Reviewing Dr. Ananya Deshmukh’s active medication schedule.");

    try {
      const response = await fetch("/api/ai/voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          context: buildPatientContext(),
          generateSpeech: true,
        }),
      });
      const data = (await response.json()) as {
        transcript?: string;
        reply?: string;
        audioBase64?: string | null;
        audioMimeType?: string | null;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Unable to process voice query.");
      }

      setVoiceState("speaking");
      setHeading("Swasthya AI Speaking");
      setTranscript(`"${data.reply}"`);

      if (data.audioBase64) {
        if (audioRef.current) {
          audioRef.current.pause();
        }
        const audio = new Audio(
          `data:${data.audioMimeType || "audio/wav"};base64,${data.audioBase64}`
        );
        audioRef.current = audio;
        audio.onended = () => {
          setVoiceState("listening");
          setHeading("Tap mic to ask another question");
        };
        await audio.play().catch(() => {
          // Browser autoplay may require gesture; transcript still shows clearly
        });
      }
    } catch (err) {
      setVoiceState("listening");
      setHeading("Tap mic to speak");
      setErrorMsg(err instanceof Error ? err.message : "Voice assistant error.");
    }
  };

  const applySimulatorState = (next: VoiceState) => {
    setErrorMsg(null);
    setVoiceState(next);
    if (next === "listening") {
      setHeading("Listening to you...");
      setTranscript('"When should I take my evening Augmentin tablet?"');
    } else if (next === "processing") {
      void processVoiceQuery({
        transcript: "When should I take my evening Augmentin tablet?",
      });
    } else {
      setHeading("Swasthya AI Speaking");
      setTranscript(
        '"Take Augmentin 625 Duo after dinner around 9:00 PM. This is guidance from your chart, not a new prescription."'
      );
    }
  };

  const handleMicToggle = async () => {
    setErrorMsg(null);

    if (isRecording && recorderRef.current) {
      recorderRef.current.stop();
      setIsRecording(false);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      // Fallback: ask Gemini using the active spoken prompt on screen
      await processVoiceQuery({
        transcript: "When should I take my evening Augmentin tablet?",
      });
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";
      const recorder = new MediaRecorder(stream, { mimeType });
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: mimeType });
        const reader = new FileReader();
        reader.onloadend = () => {
          const res = reader.result as string;
          const base64 = res.split(",")[1] || "";
          if (base64) {
            void processVoiceQuery({ audioBase64: base64, mimeType });
          }
        };
        reader.readAsDataURL(blob);
      };

      recorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setVoiceState("listening");
      setHeading("Listening... Tap mic to send");
      setTranscript("Speak clearly about your medicines, reports, or discharge plan.");
    } catch {
      // Permission denied or unavailable -> trigger live AI query on sample transcript
      await processVoiceQuery({
        transcript: "When should I take my evening Augmentin tablet?",
      });
    }
  };

  const badgeStyle =
    voiceState === "listening"
      ? "bg-primary-container text-on-primary-container"
      : voiceState === "processing"
        ? "bg-secondary-container text-on-secondary-container"
        : "bg-accent-container text-on-accent-container";

  const orbIcon =
    voiceState === "listening"
      ? isRecording
        ? "graphic_eq"
        : "mic"
      : voiceState === "processing"
        ? "hourglass_top"
        : "volume_up";

  return (
    <div className="min-h-screen flex flex-col justify-between px-page-margin py-8 bg-surface">
      {/* Top Header */}
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate("ai-chat")}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface shadow-sm hover:bg-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-label-lg">chat_bubble</span>
          <span>Text Chat</span>
        </button>
        <span className={`px-3.5 py-1.5 rounded-full font-label text-label-sm ${badgeStyle}`}>
          {isRecording
            ? "Recording"
            : voiceState === "listening"
              ? "Listening"
              : voiceState === "processing"
                ? "Processing"
                : "Speaking"}
        </span>
      </header>

      {/* Center AI Orb & Waveform */}
      <main className="flex-1 flex flex-col items-center justify-center gap-8 text-center py-6">
        <div className="relative flex items-center justify-center w-56 h-56">
          <div className="absolute inset-0 rounded-full bg-primary/20 orb-ring" />
          <div className="absolute inset-4 rounded-full bg-secondary/25 orb-breathe" />
          <div className="relative w-36 h-36 rounded-full bg-primary-deep text-on-primary-deep flex items-center justify-center shadow-lg orb-breathe">
            <span className="material-symbols-outlined text-display-lg">{orbIcon}</span>
          </div>
        </div>

        {/* Animated Audio Waveform */}
        <div className="flex items-center justify-center gap-2 h-10" aria-hidden="true">
          <span className="w-1.5 h-8 rounded-full bg-primary-deep wave-1" />
          <span className="w-1.5 h-10 rounded-full bg-primary wave-2" />
          <span className="w-1.5 h-6 rounded-full bg-secondary wave-3" />
          <span className="w-1.5 h-10 rounded-full bg-primary-deep wave-4" />
          <span className="w-1.5 h-7 rounded-full bg-primary wave-5" />
        </div>

        {/* State Transcript */}
        <div className="flex flex-col gap-2 max-w-[310px]">
          <h1 className="font-headline text-headline-md text-on-surface">{heading}</h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {transcript}
          </p>
          {errorMsg && (
            <p role="alert" className="font-body text-label-sm text-error mt-1">
              {errorMsg}
            </p>
          )}
        </div>

        {/* State Simulator / Live Ask Pills */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => applySimulatorState("listening")}
            className="px-3.5 py-1.5 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface hover:bg-primary-container cursor-pointer"
          >
            Listening
          </button>
          <button
            type="button"
            onClick={() => applySimulatorState("processing")}
            className="px-3.5 py-1.5 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface hover:bg-secondary-container cursor-pointer"
          >
            Ask Sample
          </button>
          <button
            type="button"
            onClick={() => applySimulatorState("speaking")}
            className="px-3.5 py-1.5 rounded-full bg-surface-container border border-outline font-label text-label-sm text-on-surface hover:bg-accent-container cursor-pointer"
          >
            Speaking
          </button>
        </div>
      </main>

      {/* Bottom Mic & End Controls */}
      <footer className="flex items-center justify-center gap-6 pb-4">
        <button
          type="button"
          onClick={() => navigate("ai-chat")}
          aria-label="Return to text chat"
          className="w-14 h-14 rounded-full bg-surface-container border border-outline text-on-surface flex items-center justify-center shadow-sm hover:bg-surface-container-low cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md">keyboard</span>
        </button>

        <button
          type="button"
          onClick={() => void handleMicToggle()}
          aria-label={isRecording ? "Stop recording and send" : "Start voice recording"}
          className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg hover:opacity-95 active:scale-95 transition-transform duration-120 cursor-pointer ${
            isRecording
              ? "bg-error text-on-error"
              : "bg-primary-deep text-on-primary-deep"
          }`}
        >
          <span className="material-symbols-outlined text-headline-lg">
            {isRecording ? "stop" : "mic"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate("patient-home")}
          aria-label="End voice conversation"
          className="w-14 h-14 rounded-full bg-error-container text-on-error-container flex items-center justify-center shadow-sm hover:opacity-90 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md">call_end</span>
        </button>
      </footer>
    </div>
  );
}
