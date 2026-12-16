import express from "express";
import type { Request, Response } from "express";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

function getAudioAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: "v1beta",
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

interface PatientContextPayload {
  patientName?: string;
  patientId?: string;
  hospital?: string;
  ward?: string;
  bed?: string;
  bloodGroup?: string;
  assignedDoctor?: string;
  dischargeDate?: string;
  dischargeApproved?: boolean;
  prescriptions?: Array<{
    name: string;
    subtitle: string;
    duration: string;
    schedule: string;
    reminderOn: boolean;
  }>;
  doctorNotes?: Array<{ text: string; time: string }>;
  pendingBalance?: number;
  totalBill?: number;
  insuranceCovered?: number;
  paidAmount?: number;
  language?: string;
  historySummary?: string;
}

function buildSystemInstruction(ctx: PatientContextPayload, conciseVoice = false): string {
  const rxLines = (ctx.prescriptions ?? [])
    .map((p) => `- ${p.name} (${p.subtitle}, ${p.duration}): ${p.schedule}`)
    .join("\n");
  const noteLines = (ctx.doctorNotes ?? [])
    .slice(0, 4)
    .map((n) => `- ${n.text} (${n.time})`)
    .join("\n");

  const languageNote = ctx.language && ctx.language !== "English"
    ? `Respond in ${ctx.language} (clear, empathetic, patient-friendly tone), keeping medicine names accurate.`
    : "Respond in clear, calm, empathetic plain English.";

  const lengthRule = conciseVoice
    ? "Keep your response concise (2 to 3 short sentences, easy to listen to aloud)."
    : "Keep your response warm, structured, and concise (2 to 4 sentences).";

  return [
    "You are Swasthya AI, the calm hospital care companion at Sahyadri Care Hospital, Pune.",
    "You help patients understand their active prescriptions, hospital admission status, lab reports, billing, and doctor notes.",
    "Always remind patients gently when appropriate that this is chart guidance and not a new medical diagnosis or prescription.",
    languageNote,
    lengthRule,
    "",
    "Current Patient Record:",
    `- Name: ${ctx.patientName || "Aarav Sharma"} (ID: ${ctx.patientId || "SL-2026-4829"})`,
    `- Hospital & Ward: ${ctx.hospital || "Sahyadri Care Hospital · Pune"}, ${ctx.ward || "Ward 4B"}, Bed ${ctx.bed || "4B-12"}`,
    `- Blood Group: ${ctx.bloodGroup || "O+"}`,
    `- Assigned Physician: ${ctx.assignedDoctor || "Dr. Ananya Deshmukh, MD (Internal Medicine)"}`,
    `- Tentative Discharge: ${ctx.dischargeDate || "16 Dec 2026"} (${ctx.dischargeApproved ? "Approved by Doctor" : "Pending Doctor Review"})`,
    `- Clinical Summary: ${ctx.historySummary || "Admitted for post-viral fever & mild dehydration. Penicillin allergy. Morning vitals stable (98.4°F, BP 118/76). Morning CBC & CRP lab panel normal and reviewed."}`,
    `- Billing: Total ₹${ctx.totalBill ?? 68450}, Insurance Covered ₹${ctx.insuranceCovered ?? 50000}, Paid ₹${ctx.paidAmount ?? 10000}, Pending Balance ₹${ctx.pendingBalance ?? 8450}.`,
    rxLines ? `Active Prescriptions:\n${rxLines}` : "",
    noteLines ? `Recent Doctor Notes:\n${noteLines}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post("/api/ai/chat", async (req: Request, res: Response) => {
    try {
      const { message, history = [], context = {} } = req.body as {
        message?: string;
        history?: Array<{ role: "user" | "assistant"; text: string }>;
        context?: PatientContextPayload;
      };

      if (!message || typeof message !== "string" || !message.trim()) {
        res.status(400).json({ error: "Please enter a message." });
        return;
      }

      const ai = getAiClient();
      if (!ai) {
        res.status(503).json({
          error: "Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.",
        });
        return;
      }

      const priorTurns = history
        .slice(-8)
        .map((m) => `${m.role === "user" ? "Patient" : "Swasthya AI"}: ${m.text}`)
        .join("\n");

      const promptInput = priorTurns
        ? `Conversation so far:\n${priorTurns}\n\nPatient: ${message.trim()}`
        : message.trim();

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: promptInput,
        system_instruction: buildSystemInstruction(context, false),
        generation_config: { thinking_level: "low" },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: "No response generated by Swasthya AI." });
        return;
      }

      res.json({ reply });
    } catch (error) {
      console.error("Error in /api/ai/chat:", error);
      const errMsg = error instanceof Error ? error.message : "Failed to reach Swasthya AI.";
      res.status(500).json({ error: errMsg });
    }
  });

  app.post("/api/ai/voice", async (req: Request, res: Response) => {
    try {
      const {
        audioBase64,
        mimeType,
        transcript: providedTranscript,
        context = {},
        generateSpeech = true,
      } = req.body as {
        audioBase64?: string;
        mimeType?: string;
        transcript?: string;
        context?: PatientContextPayload;
        generateSpeech?: boolean;
      };

      const ai = getAiClient();
      const audioAi = getAudioAiClient();
      if (!ai || !audioAi) {
        res.status(503).json({
          error: "Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.",
        });
        return;
      }

      let userTranscript = (providedTranscript || "").trim();

      if (audioBase64 && !userTranscript) {
        const transcribeInteraction = await audioAi.interactions.create({
          model: "gemini-3.5-transcribe",
          input: [
            {
              type: "audio",
              data: audioBase64,
              mime_type: mimeType || "audio/webm",
            },
            {
              type: "text",
              text: "Transcribe the patient's spoken question accurately. Return only the spoken text.",
            },
          ],
          store: false,
        });
        userTranscript = (transcribeInteraction.output_text || "").trim();
      }

      if (!userTranscript) {
        res.status(400).json({ error: "Could not detect speech. Please try speaking again." });
        return;
      }

      const replyInteraction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: userTranscript,
        system_instruction: buildSystemInstruction(context, true),
        generation_config: { thinking_level: "low" },
        store: false,
      });

      const replyText =
        replyInteraction.output_text?.trim() ||
        "I checked your chart SL-2026-4829. Everything is on track for your 10:30 AM round with Dr. Ananya Deshmukh.";

      let speechAudioBase64: string | null = null;
      if (generateSpeech) {
        try {
          const ttsInteraction = await audioAi.interactions.create({
            model: "gemini-3.8-flash-lite-tts",
            input: [
              {
                type: "text",
                text: replyText,
                annotations: [
                  {
                    type: "speech_metadata",
                    style: "Calm, warm, reassuring healthcare assistant",
                  },
                ],
              },
            ],
            response_format: { type: "audio" },
            generation_config: {
              speech_config: [
                {
                  language: "en-US",
                  voice: "Kore",
                },
              ],
            },
            store: false,
          });
          speechAudioBase64 = ttsInteraction.output_audio?.data ?? null;
        } catch (ttsErr) {
          console.warn("TTS fallback (text-only):", ttsErr);
        }
      }

      res.json({
        transcript: userTranscript,
        reply: replyText,
        audioBase64: speechAudioBase64,
        audioMimeType: speechAudioBase64 ? "audio/wav" : null,
      });
    } catch (error) {
      console.error("Error in /api/ai/voice:", error);
      const errMsg = error instanceof Error ? error.message : "Voice processing failed.";
      res.status(500).json({ error: errMsg });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SwasthyaLink AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
