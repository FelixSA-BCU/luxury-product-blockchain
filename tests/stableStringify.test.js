import { describe, it, expect } from "vitest";
import stableStringify from "../src/utils/stableStringify.js";

describe("stableStringify", () => {
  it("should serialize objects consistently regardless of key order", () => {
    const objectA = {
      serialNumber: "ROLEX-SUB-9981",
      action: "TRANSFER",
      fromAddress: "Barbie",
      toAddress: "CollectorA"
    };

    const objectB = {
      toAddress: "CollectorA",
      fromAddress: "Barbie",
      action: "TRANSFER",
      serialNumber: "ROLEX-SUB-9981"
    };

    expect(stableStringify(objectA)).toBe(stableStringify(objectB));
  });
});