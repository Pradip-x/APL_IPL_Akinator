import { describe, expect, it } from "vitest";
import type { NextApiRequest, NextApiResponse } from "next";
import handler from "./answer.js";

const createResponse = () => {
  let statusCode = 200;
  let body: unknown;

  const response = {
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(payload: unknown) {
      body = payload;
      return this;
    }
  } as unknown as NextApiResponse;

  return {
    response,
    getStatus: () => statusCode,
    getBody: () => body
  };
};

describe("api/session/answer", () => {
  it("returns 400 for an invalid payload", async () => {
    const request = {
      method: "POST",
      body: {
        sessionId: "not-a-uuid",
        answer: "yes"
      }
    } as unknown as NextApiRequest;
    const { response, getStatus, getBody } = createResponse();

    await handler(request, response);

    expect(getStatus()).toBe(400);
    expect(getBody()).toEqual({ error: "Invalid answer payload." });
  });
});
