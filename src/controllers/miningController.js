import "dotenv/config";
import { blockchain } from "./chainController.js";

export function minePendingTransactions(req, res, next) {
  try {
    const difficulty = Number(process.env.POW_DIFFICULTY || 1);

    const block = blockchain.minePendingTransactions(difficulty);

    res.status(201).json({
      message: "Pending transactions mined successfully",
      block
    });
  } catch (error) {
    next(error);
  }
}