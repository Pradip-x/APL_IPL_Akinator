import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import { withMethod, sendError } from "../../src/server/lib/api.js";
import { submitAnswer } from "../../src/server/services/gameService.js";

const answerSchema = z.object({
  sessionId: z.string().uuid(),
  answer: z.enum(["yes", "no", "maybe", "dont_know"])
});

const handler = withMethod("POST", async (request: NextApiRequest, response: NextApiResponse) => {
  const result = answerSchema.safeParse(request.body);
  if (!result.success) {
    sendError(response, 400, "Invalid answer payload.");
    return;
  }

  const payload = await submitAnswer(result.data.sessionId, result.data.answer);
  response.status(200).json(payload);
});

export default handler;