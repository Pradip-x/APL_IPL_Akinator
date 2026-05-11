import type { NextApiRequest, NextApiResponse } from "next";
import { withMethod } from "@/server/lib/api";
import { getAnalyticsSummary } from "@/server/services/gameService";

export default withMethod("GET", async (_request: NextApiRequest, response: NextApiResponse) => {
  const payload = await getAnalyticsSummary();
  response.status(200).json(payload);
});

