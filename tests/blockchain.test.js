import { describe, it, expect } from "vitest";
import Blockchain from "../src/engine/Blockchain.js";

describe("Blockchain", () => {
  it("should create a blockchain with a genesis block", () => {
    const blockchain = new Blockchain();

    expect(blockchain.chain).toHaveLength(1);
    expect(blockchain.chain[0].index).toBe(0);
    expect(blockchain.chain[0].previousHash).toBe("0");
  });

  it("should return the latest block", () => {
    const blockchain = new Blockchain();

    const latestBlock = blockchain.getLatestBlock();

    expect(latestBlock).toBe(blockchain.chain[0]);
  });

  it("should add a valid REGISTER transaction to pending transactions", () => {
    const blockchain = new Blockchain();

    const transaction = {
      serialNumber: "ROLEX-SUB-9981",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    };

    blockchain.addTransaction(transaction);

    expect(blockchain.pendingTransactions).toHaveLength(1);
    expect(blockchain.pendingTransactions[0]).toEqual(transaction);
  });
});