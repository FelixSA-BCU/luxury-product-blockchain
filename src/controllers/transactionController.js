import { blockchain } from "./chainController.js";

export function createTransaction(req, res, next) {
  try {
    const transaction = req.body;

    blockchain.addTransaction(transaction);

    res.status(201).json({
      message: "Transaction added to pending transactions",
      transaction
    });
  } catch (error) {
    error.statusCode = 422;
    next(error);
  }
}