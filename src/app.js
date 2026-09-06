import express from "express";
import chainRoutes from "./routes/chainRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import miningRoutes from "./routes/miningRoutes.js";
import verificationRoutes from "./routes/verificationRoutes.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

app.use("/api/chain", chainRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/mine", miningRoutes);
app.use("/api/verify", verificationRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;