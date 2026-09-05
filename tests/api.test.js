import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("Blockchain API", () => {
  it("GET /api/chain should return the blockchain", async () => {
    const response = await request(app).get("/api/chain");

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty("chain");
    expect(response.body.chain).toHaveLength(1);
  });

  it("POST /api/transactions should add a valid transaction", async () => {
    const transaction = {
      serialNumber: "ROLEX-DATEJUST-1001",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    };

    const response = await request(app)
      .post("/api/transactions")
      .send(transaction);

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("message");
    expect(response.body).toHaveProperty("transaction");
    expect(response.body.transaction).toEqual(transaction);
  });
});