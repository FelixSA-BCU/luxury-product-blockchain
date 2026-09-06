import { blockchain } from "./chainController.js";

export function createTransaction(req, res, next) {
  try {
    const transaction = req.body;

    const {
      serialNumber,
      action,
      fromAddress,
      toAddress,
      timestamp
    } = transaction;

    if (
      !serialNumber ||
      !action ||
      !toAddress ||
      !timestamp ||
      (action === "TRANSFER" && !fromAddress)
    ) {
      const error = new Error("Missing required transaction fields");
      error.statusCode = 400;
      throw error;
    }

    const allowedActions = ["REGISTER", "TRANSFER"];

    if (!allowedActions.includes(action)) {
      const error = new Error("Invalid transaction action");
      error.statusCode = 400;
      throw error;
    }

    blockchain.addTransaction(transaction);

    res.status(201).json({
      message: "Transaction added to pending transactions",
      transaction
    });
  } catch (error) {
    if (!error.statusCode) {
      error.statusCode = 422;
    }

    next(error);
  }
}