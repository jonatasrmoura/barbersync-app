import { describe, it, expect } from "vitest";
import { app } from "./app.js";

describe("GET /health", () => {
  it("should return status ok and 200", async () => {
    const response = await app.inject({
      method: "GET",
      url: "/health"
    });

    expect(response.statusCode).toBe(200);

    const body = JSON.parse(response.body);
    expect(body).toHaveProperty("status", "ok");
    expect(body).toHaveProperty("timestamp");
  });
});
