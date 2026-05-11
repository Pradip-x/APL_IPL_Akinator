import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import { withMethod, sendError } from "../../src/server/lib/api.js";
import { submitFeedback } from "../../src/server/services/gameService.js";

const feedbackSchema = z.object({
  sessionId: z.string().uuid(),
  predictedPlayerSlug: z.string().min(1),
  actualPlayerSlug: z.string().min(1),
  outcome: z.enum(["correct", "incorrect"]),
  notes: z.string().optional()
});

export default withMethod("POST", async (request: NextApiRequest, response: NextApiResponse) => {
  const result = feedbackSchema.safeParse(request.body);
  if (!result.success) {
    sendError(response, 400, "Invalid feedback payload.");
    return;
  }

  const payload = await submitFeedback(result.data);
  response.status(200).json(payload);
});