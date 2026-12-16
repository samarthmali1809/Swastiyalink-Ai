import { processVoiceRequest } from "../../lib/geminiHandlers.ts";

interface VercelRequestLike {
  method?: string;
  body?: unknown;
}

interface VercelResponseLike {
  status: (code: number) => { json: (data: unknown) => void };
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  const body = (typeof req.body === "object" && req.body !== null ? req.body : {}) as Record<
    string,
    unknown
  >;
  const result = await processVoiceRequest(body);
  res.status(result.status).json(result.payload);
}
