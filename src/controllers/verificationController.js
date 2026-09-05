import { blockchain } from "./chainController.js";

export function verifyProduct(req, res, next) {
  try {
    const { id } = req.params;

    const history = blockchain.chain
      .flatMap((block) => block.data)
      .filter((transaction) => transaction.serialNumber === id);

    if (history.length === 0) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    const latestTransaction = history[history.length - 1];

    res.status(200).json({
      serialNumber: id,
      currentOwner: latestTransaction.toAddress,
      history
    });
  } catch (error) {
    next(error);
  }
}