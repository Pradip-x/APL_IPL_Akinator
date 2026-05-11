import type { NextApiRequest, NextApiResponse } from "next";

export const sendError = (
  response: NextApiResponse,
  statusCode: number,
  message: string
): void => {
  response.status(statusCode).json({ error: message });
};

export const withMethod =
  (
    method: "GET" | "POST",
    handler: (request: NextApiRequest, response: NextApiResponse) => Promise<void>
  ) =>
  async (request: NextApiRequest, response: NextApiResponse): Promise<void> => {
    if (request.method !== method) {
      sendError(response, 405, "Method not allowed.");
      return;
    }

    try {
      await handler(request, response);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected server error.";
      sendError(response, 500, message);
    }
  };

