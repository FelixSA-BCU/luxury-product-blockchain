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

  it("should reject a transfer from someone who is not the current owner", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      serialNumber: "ROLEX-SUB-9981",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Barbie",
      timestamp: 1772188800000
    });

    const invalidTransfer = {
      serialNumber: "ROLEX-SUB-9981",
      action: "TRANSFER",
      fromAddress: "Ken",
      toAddress: "CollectorA",
      timestamp: 1772188900000
    };

    expect(() => blockchain.addTransaction(invalidTransfer)).toThrow(
      "Only the current owner can transfer this product"
    );
  });

  it("should allow the current owner to transfer the product", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      serialNumber: "ROLEX-SUB-9981",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Barbie",
      timestamp: 1772188800000
    });

    const validTransfer = {
      serialNumber: "ROLEX-SUB-9981",
      action: "TRANSFER",
      fromAddress: "Barbie",
      toAddress: "CollectorA",
      timestamp: 1772188900000
    };

    blockchain.addTransaction(validTransfer);

    expect(blockchain.pendingTransactions).toHaveLength(2);
    expect(blockchain.pendingTransactions[1]).toEqual(validTransfer);
  });

  it("should reject registering the same product twice", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      serialNumber: "ROLEX-SUB-9981",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    });

    const duplicateRegistration = {
      serialNumber: "ROLEX-SUB-9981",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "FakeManufacturer",
      timestamp: 1772188900000
    };

    expect(() =>
      blockchain.addTransaction(duplicateRegistration)
    ).toThrow("Product is already registered");
  });

  it("should mine pending transactions into a new block", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      serialNumber: "ROLEX-SUB-9981",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    });

    const minedBlock = blockchain.minePendingTransactions(1);

    expect(blockchain.chain).toHaveLength(2);
    expect(minedBlock.data).toHaveLength(1);
    expect(minedBlock.data[0].serialNumber).toBe("ROLEX-SUB-9981");
    expect(blockchain.pendingTransactions).toHaveLength(0);
    expect(minedBlock.previousHash).toBe(blockchain.chain[0].hash);
    expect(minedBlock.hash.startsWith("0")).toBe(true);
  });

  it("should validate an untampered blockchain", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      serialNumber: "ROLEX-SUB-9981",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    });

    blockchain.minePendingTransactions(1);

    expect(blockchain.isChainValid()).toBe(true);
  });

  it("should detect a tampered blockchain", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      serialNumber: "ROLEX-SUB-9981",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    });
  
  blockchain.minePendingTransactions(1);

    blockchain.chain[1].data[0].toAddress = "Hacker";

    expect(blockchain.isChainValid()).toBe(false);
  });

  it("should reject a block that does not satisfy Proof-of-Work difficulty", () => {
    const blockchain = new Blockchain();

    blockchain.addTransaction({
      serialNumber: "ROLEX-POW-6001",
      action: "REGISTER",
      fromAddress: null,
      toAddress: "Rolex",
      timestamp: 1772188800000
    });

    blockchain.minePendingTransactions(1);
  
    const block = blockchain.chain[1];

    do {
      block.nonce++;
      block.hash = block.calculateHash();
    } while (block.hash.startsWith("0"));

    expect(block.hash).not.toMatch(/^0/);
    expect(blockchain.isChainValid(1)).toBe(false);
  });
});