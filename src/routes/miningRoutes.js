import express from "express";
import { minePendingTransactions } from "../controllers/miningController.js";

const router = express.Router();

router.post("/", minePendingTransactions);

export default router;