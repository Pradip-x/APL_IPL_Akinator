import type { NextApiRequest, NextApiResponse } from "next";
import { withMethod } from "../../src/server/lib/api.js";
import { startSession } from "../../src/server/services/gameService.js";

export default withMethod("POST", async (_request: NextApiRequest, response: NextApiResponse) => {
  const payload = await startSession();
  response.status(200).json(payload);
});