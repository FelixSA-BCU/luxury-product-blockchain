import express from "express";
import chainRoutes from "./routes/chainRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

app.use("/api/chain", chainRoutes);
app.use("/api/transactions", transactionRoutes);

app.use(errorHandler);

export default app;