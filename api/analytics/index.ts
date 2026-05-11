import type { NextApiRequest, NextApiResponse } from "next";
import { withMethod } from "../../src/server/lib/api.js";
import { getAnalyticsSummary } from "../../src/server/services/gameService.js";

export default withMethod("GET", async (_request: NextApiRequest, response: NextApiResponse) => {
  const payload = await getAnalyticsSummary();
  response.status(200).json(payload);
});