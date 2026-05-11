import type { NextApiRequest, NextApiResponse } from "next";
import { withMethod } from "@/server/lib/api";
import { startSession } from "@/server/services/gameService";

export default withMethod("POST", async (_request: NextApiRequest, response: NextApiResponse) => {
  const payload = await startSession();
  response.status(200).json(payload);
});

