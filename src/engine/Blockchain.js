import Block from "./Block.js";

class Blockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
    this.pendingTransactions = [];
  }

  createGenesisBlock() {
    return new Block(
      0,
      1772188800000,
      [],
      "0"
    );
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addTransaction(transaction) {
    const productTransactions = [
      ...this.chain.flatMap((block) => block.data),
      ...this.pendingTransactions
    ].filter(
      (tx) => tx.serialNumber === transaction.serialNumber
    );

    if (transaction.action === "REGISTER") {
      if (productTransactions.length > 0) {
        throw new Error("Product is already registered");
      }
    }

    if (transaction.action === "TRANSFER") {
      if (productTransactions.length === 0) {
        throw new Error("Product does not exist");
      }

      const latestTransaction =
        productTransactions[productTransactions.length - 1];

      const currentOwner = latestTransaction.toAddress;

      if (transaction.fromAddress !== currentOwner) {
        throw new Error(
          "Only the current owner can transfer this product"
        );
      }
    }

    this.pendingTransactions.push(transaction);
  }
  
  minePendingTransactions(difficulty) {
    const newBlock = new Block(
      this.chain.length,
      Date.now(),
      [...this.pendingTransactions],
      this.getLatestBlock().hash
    );

    newBlock.mineBlock(difficulty);

    this.chain.push(newBlock);
    this.pendingTransactions = [];

    return newBlock;
  }

  isChainValid(difficulty = 1) {
    const target = "0".repeat(difficulty);

    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      if (currentBlock.hash !== currentBlock.calculateHash()) {
        return false;
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }

      if (!currentBlock.hash.startsWith(target)) {
        return false;
      }
    }

    return true;
  }
}

export default Blockchain;