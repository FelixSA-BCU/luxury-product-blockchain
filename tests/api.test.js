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

  it("POST /api/transactions should return 422 for an invalid transfer", async () => {
    const registerTransaction = {
      serialNumber: "ROLEX-SUB-2001",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Barbie",
      timestamp: 1772188800000
    };

    await request(app)
      .post("/api/transactions")
      .send(registerTransaction);

    const invalidTransfer = {
      serialNumber: "ROLEX-SUB-2001",
      action: "TRANSFER",
      fromAddress: "Ken",
      toAddress: "CollectorA",
      timestamp: 1772188900000
    };

    const response = await request(app)
      .post("/api/transactions")
      .send(invalidTransfer);

    expect(response.status).toBe(422);
    expect(response.body).toEqual({
      error: "Only the current owner can transfer this product"
    });
  });

  it("POST /api/mine should mine pending transactions into a new block", async () => {
    const transaction = {
      serialNumber: "ROLEX-GMT-3001",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    };

    await request(app)
      .post("/api/transactions")
      .send(transaction);

    const response = await request(app)
      .post("/api/mine");

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("message");
    expect(response.body).toHaveProperty("block");
    expect(response.body.block.data).toContainEqual(transaction);
    expect(response.body.block.hash.startsWith("0")).toBe(true);
  });

  it("GET /api/verify/:id should return product history and current owner", async () => {
    const registerTransaction = {
      serialNumber: "ROLEX-DAYTONA-4001",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    };

    const transferTransaction = {
      serialNumber: "ROLEX-DAYTONA-4001",
      action: "TRANSFER",
      fromAddress: "Rolex",
      toAddress: "CollectorA",
      timestamp: 1772188900000
    };

    await request(app)
      .post("/api/transactions")
      .send(registerTransaction);

    await request(app)
      .post("/api/transactions")
      .send(transferTransaction);

    await request(app)
      .post("/api/mine");

    const response = await request(app)
      .get("/api/verify/ROLEX-DAYTONA-4001");

    expect(response.status).toBe(200);
    expect(response.body.serialNumber).toBe("ROLEX-DAYTONA-4001");
    expect(response.body.currentOwner).toBe("CollectorA");
    expect(response.body.history).toHaveLength(2);
  });

  it("GET /api/verify/:id should return 404 for an unknown product", async () => {
    const response = await request(app)
      .get("/api/verify/UNKNOWN-PRODUCT");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: "Product not found"
    });
  });

  it("POST /api/transactions should return 400 for missing required fields", async () => {
    const invalidTransaction = {
      action: "REGISTER",
      toAddress: "Rolex"
    };

    const response = await request(app)
      .post("/api/transactions")
      .send(invalidTransaction);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: "Missing required transaction fields"
    });
  });

  it("should return 404 for an unknown API route", async () => {
    const response = await request(app)
      .get("/api/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: "Route not found"
    });
  });

  it("POST /api/transactions should return 400 for an invalid action", async () => {
    const invalidTransaction = {
      serialNumber: "ROLEX-INVALID-5001",
      action: "HACK",
      fromAddress: null,
      toAddress: "Someone",
      timestamp: 1772188800000
    };

    const response = await request(app)
      .post("/api/transactions")
      .send(invalidTransaction);

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: "Invalid transaction action"
    });
  });
});