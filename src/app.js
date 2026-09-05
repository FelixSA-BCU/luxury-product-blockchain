import express from "express";
import chainRoutes from "./routes/chainRoutes.js";

const app = express();

app.use(express.json());

app.use("/api/chain", chainRoutes);

export default app;