import type { NextApiRequest, NextApiResponse } from "next";
import { z } from "zod";
import { withMethod, sendError } from "../../src/server/lib/api.js";
import { getCurrentQuestion } from "../../src/server/services/gameService.js";

const schema = z.object({
  sessionId: z.string().uuid()
});

export default withMethod("GET", async (request: NextApiRequest, response: NextApiResponse) => {
  const result = schema.safeParse(request.query);
  if (!result.success) {
    sendError(response, 400, "Invalid session id.");
    return;
  }

  const payload = await getCurrentQuestion(result.data.sessionId);
  response.status(200).json(payload);
});