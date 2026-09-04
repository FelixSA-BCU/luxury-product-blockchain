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
    if (transaction.action === "TRANSFER") {
      const productTransactions = [
        ...this.chain.flatMap((block) => block.data),
        ...this.pendingTransactions
      ].filter(
        (tx) => tx.serialNumber === transaction.serialNumber
      );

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
}

export default Blockchain;