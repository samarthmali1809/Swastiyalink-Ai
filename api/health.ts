interface VercelRequestLike {
  method?: string;
}

interface VercelResponseLike {
  status: (code: number) => { json: (data: unknown) => void };
}

export default function handler(_req: VercelRequestLike, res: VercelResponseLike) {
  res.status(200).json({ ok: true });
}
