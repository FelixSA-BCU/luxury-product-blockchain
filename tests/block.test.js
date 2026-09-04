import { describe, it, expect } from "vitest";
import Block from "../src/engine/Block.js";

describe("Block", () => {
  it("should calculate a SHA-256 hash for the block", () => {
    const block = new Block(
      1,
      1772188800000,
      [{ serialNumber: "ROLEX-SUB-9981" }],
      "previous-hash"
    );

    expect(block.hash).toBeDefined();
    expect(typeof block.hash).toBe("string");
    expect(block.hash).toHaveLength(64);
  });

  it("should mine a block with the required difficulty", () => {
    const block = new Block(
      1,
      1772188800000,
      [{ serialNumber: "ROLEX-SUB-9981" }],
      "previous-hash"
    );

    const difficulty = 2;

    block.mineBlock(difficulty);

    expect(block.hash.startsWith("0".repeat(difficulty))).toBe(true);
    expect(block.nonce).toBeGreaterThan(0);
  });
});